import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getAudio } from './db';
import { settings } from './store';

// ───────────── Playback ─────────────
// One shared <audio> element, so only one clip plays at a time. Speed is pitch-preserving, so slowed
// speech still sounds like her.

type PlayState = { key: string | null; playing: boolean };

class Player {
  private el = new Audio();
  private urls = new Map<string, string>();
  private blobUrls = new WeakMap<Blob, string>();
  private state: PlayState = { key: null, playing: false };
  private listeners = new Set<() => void>();

  constructor() {
    this.el.preload = 'auto';
    const sync = () => this.emit({ ...this.state, playing: !this.el.paused && !this.el.ended });
    this.el.addEventListener('play', sync);
    this.el.addEventListener('pause', sync);
    this.el.addEventListener('ended', sync);
  }

  subscribe = (l: () => void) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
  getState = () => this.state;
  private emit(s: PlayState) {
    this.state = s;
    this.listeners.forEach((l) => l());
  }

  /** Plays a recording from the database. `version` (recordedAt) busts the cache after re-recording. */
  async play(id: string, version?: number) {
    const key = `${id}@${version ?? 0}`;
    let url = this.urls.get(key);
    if (!url) {
      const blob = await getAudio(id);
      if (!blob) return;
      url = URL.createObjectURL(blob);
      this.urls.set(key, url);
    }
    await this.start(key, url);
  }

  /** Plays an unsaved blob, e.g. a take you're reviewing before you save it. */
  async playBlob(blob: Blob, key: string) {
    // Cached per blob, not per key, so a fresh take never plays the previous one.
    let url = this.blobUrls.get(blob);
    if (!url) {
      url = URL.createObjectURL(blob);
      this.blobUrls.set(blob, url);
    }
    await this.start(key, url);
  }

  toggle(key: string, start: () => Promise<void>) {
    if (this.state.key === key && this.state.playing) this.el.pause();
    else void start();
  }

  private async start(key: string, url: string) {
    const { speed, loop } = settings.get();
    if (this.el.src !== url) this.el.src = url;
    this.el.currentTime = 0;
    this.el.defaultPlaybackRate = speed;
    this.el.playbackRate = speed;
    this.el.preservesPitch = true;
    this.el.loop = loop;
    this.emit({ key, playing: true });
    try {
      await this.el.play();
    } catch {
      this.emit({ key, playing: false });
    }
  }

  stop() {
    this.el.pause();
  }

  applySettings() {
    const { speed, loop } = settings.get();
    this.el.playbackRate = speed;
    this.el.loop = loop;
  }

  forget(prefix: string) {
    for (const [key, url] of this.urls) {
      if (key.startsWith(prefix)) {
        URL.revokeObjectURL(url);
        this.urls.delete(key);
      }
    }
  }
}

export const player = new Player();

export function usePlayer(): PlayState {
  return useSyncExternalStore(player.subscribe, player.getState);
}

// ───────────── Recording ─────────────

export type RecorderStatus = 'idle' | 'starting' | 'recording' | 'error';

const MAX_SECONDS = 30;

function pickMimeType(): string | undefined {
  const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  return types.find((t) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(t));
}

/**
 * Microphone recorder. The mic stream stays open while the component is mounted (one lesson), so
 * each take starts instantly and the first syllable isn't clipped.
 */
export function useRecorder() {
  const [status, setStatus] = useState<RecorderStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [level, setLevel] = useState(0);

  const stream = useRef<MediaStream | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const ctx = useRef<AudioContext | null>(null);
  const raf = useRef<number>(0);
  const timer = useRef<number>(0);
  const resolveStop = useRef<((b: Blob | null) => void) | null>(null);

  const release = useCallback(() => {
    cancelAnimationFrame(raf.current);
    clearInterval(timer.current);
    if (recorder.current?.state === 'recording') recorder.current.stop();
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    void ctx.current?.close();
    ctx.current = null;
  }, []);

  useEffect(() => release, [release]);

  const ensureStream = useCallback(async () => {
    if (stream.current?.active) return stream.current;
    const s = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    stream.current = s;
    // Level meter, so you can see the mic is hearing you.
    try {
      const ac = new AudioContext();
      const analyser = ac.createAnalyser();
      analyser.fftSize = 512;
      ac.createMediaStreamSource(s).connect(analyser);
      ctx.current = ac;
      const buf = new Uint8Array(analyser.fftSize);
      const tick = () => {
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (const v of buf) sum += ((v - 128) / 128) ** 2;
        setLevel(Math.min(1, Math.sqrt(sum / buf.length) * 4));
        raf.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      /* the meter is optional */
    }
    return s;
  }, []);

  const start = useCallback(async () => {
    setError(null);
    player.stop();
    setStatus('starting');
    try {
      const s = await ensureStream();
      await ctx.current?.resume();
      const mimeType = pickMimeType();
      const rec = new MediaRecorder(s, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 64_000 });
      chunks.current = [];
      rec.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      rec.onstop = () => {
        clearInterval(timer.current);
        const blob = new Blob(chunks.current, { type: rec.mimeType || mimeType || 'audio/webm' });
        setStatus('idle');
        resolveStop.current?.(blob.size > 0 ? blob : null);
        resolveStop.current = null;
      };
      rec.onstart = () => {
        setStatus('recording');
        const t0 = Date.now();
        setElapsed(0);
        timer.current = window.setInterval(() => {
          const secs = (Date.now() - t0) / 1000;
          setElapsed(secs);
          if (secs >= MAX_SECONDS && rec.state === 'recording') rec.stop();
        }, 100);
      };
      recorder.current = rec;
      rec.start();
    } catch (e) {
      setStatus('error');
      const name = (e as DOMException)?.name;
      setError(
        name === 'NotAllowedError'
          ? 'Microphone access was blocked. Allow it in your browser’s site settings, then try again.'
          : name === 'NotFoundError'
            ? 'No microphone found.'
            : `Couldn’t start recording (${name || String(e)}).`,
      );
    }
  }, [ensureStream]);

  /** Stops the take and resolves with the audio, or null if nothing was captured. */
  const stop = useCallback(
    () =>
      new Promise<Blob | null>((resolve) => {
        const rec = recorder.current;
        if (!rec || rec.state !== 'recording') return resolve(null);
        resolveStop.current = resolve;
        rec.stop();
      }),
    [],
  );

  return { status, error, elapsed, level, start, stop, release };
}
