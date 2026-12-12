import { useEffect, useRef } from 'react';
import { player, usePlayer, type useRecorder } from '../lib/audio';
import { settings } from '../lib/store';
import { IconMic, IconPause, IconPlay, IconRepeat, IconStop } from './icons';

const SPEEDS = [0.5, 0.75, 1] as const;

/** Round play/pause button for a saved recording. */
export function PlayButton({
  id,
  version,
  size = 'md',
  label = 'Play',
}: {
  id: string;
  version?: number;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}) {
  const key = `${id}@${version ?? 0}`;
  const st = usePlayer();
  const playing = st.key === key && st.playing;
  return (
    <button
      className={`play-btn play-${size} ${playing ? 'playing' : ''}`}
      aria-label={playing ? 'Pause' : label}
      onClick={(e) => {
        e.stopPropagation();
        player.toggle(key, () => player.play(id, version));
      }}
    >
      {playing ? <IconPause size={size === 'lg' ? 30 : 20} /> : <IconPlay size={size === 'lg' ? 30 : 20} />}
    </button>
  );
}

/** Speed and loop controls, shared by every player. */
export function SpeedControl() {
  const { speed, loop } = settings.use();
  const set = (patch: Partial<{ speed: number; loop: boolean }>) => {
    settings.set(patch);
    player.applySettings();
  };
  return (
    <div className="speed-row">
      <div className="segmented small" role="radiogroup" aria-label="Playback speed">
        {SPEEDS.map((s) => (
          <button key={s} role="radio" aria-checked={speed === s} className={speed === s ? 'on' : ''} onClick={() => set({ speed: s })}>
            {s}×
          </button>
        ))}
      </div>
      <button
        className={`toggle-btn ${loop ? 'on' : ''}`}
        aria-pressed={loop}
        onClick={() => set({ loop: !loop })}
        title="Repeat: loop the clip so you can shadow it"
      >
        <IconRepeat size={18} /> Repeat
      </button>
    </div>
  );
}

/** Big player: play button plus speed controls. Optionally plays as soon as it appears. */
export function AudioBar({ id, version, autoPlay }: { id: string; version?: number; autoPlay?: boolean }) {
  const played = useRef<string | null>(null);
  useEffect(() => {
    const key = `${id}@${version ?? 0}`;
    if (autoPlay && played.current !== key) {
      played.current = key;
      void player.play(id, version);
    }
  }, [autoPlay, id, version]);
  useEffect(() => () => player.stop(), []);
  return (
    <div className="audio-bar">
      <PlayButton id={id} version={version} size="lg" />
      <SpeedControl />
    </div>
  );
}

type Recorder = ReturnType<typeof useRecorder>;

/**
 * Record / re-record control. Shows the new take (if any), or the saved recording, with playback.
 */
export function RecordPanel({
  recorder,
  take,
  onTake,
  saved,
  takeKey,
}: {
  recorder: Recorder;
  take: Blob | null;
  onTake: (b: Blob | null) => void;
  saved?: { id: string; version?: number };
  /** Unique per take, for playback caching. */
  takeKey: string;
}) {
  const st = usePlayer();
  const recording = recorder.status === 'recording' || recorder.status === 'starting';
  const savedKey = saved ? `${saved.id}@${saved.version ?? 0}` : null;
  const showPlaying = take ? st.key === takeKey && st.playing : !!savedKey && st.key === savedKey && st.playing;

  const toggle = async () => {
    if (recording) {
      const blob = await recorder.stop();
      if (blob && recorder.elapsed >= 0.4) {
        onTake(blob);
        // Play it straight back so she can check it.
        void player.playBlob(blob, takeKey);
      }
    } else {
      await recorder.start();
    }
  };

  const hasSomething = !!take || !!saved;

  return (
    <div className="record-panel">
      <div className="record-row">
        <button
          className={`rec-btn ${recording ? 'recording' : ''}`}
          onClick={toggle}
          aria-label={recording ? 'Stop recording' : 'Start recording'}
          style={recording ? ({ '--level': recorder.level } as React.CSSProperties) : undefined}
        >
          {recording ? <IconStop size={30} /> : <IconMic size={30} />}
        </button>
        <div className="record-info">
          {recording ? (
            <>
              <div className="rec-live">
                <span className="rec-dot" /> Recording {recorder.elapsed.toFixed(1)}s
              </div>
              <div className="level">
                <div style={{ width: `${Math.round(recorder.level * 100)}%` }} />
              </div>
              <div className="hint">Tap the square when finished</div>
            </>
          ) : take ? (
            <>
              <div className="rec-status new">New take ready</div>
              <div className="hint">Not happy? Tap the mic to record again.</div>
            </>
          ) : saved ? (
            <>
              <div className="rec-status">Recorded</div>
              <div className="hint">Tap the mic to replace it</div>
            </>
          ) : (
            <>
              <div className="rec-status">Tap the mic and say it</div>
              <div className="hint">Speak naturally, at normal speed</div>
            </>
          )}
        </div>
        {!recording && hasSomething && (
          <button
            className={`play-btn play-md ${showPlaying ? 'playing' : ''}`}
            aria-label={showPlaying ? 'Pause' : 'Play recording'}
            onClick={() => {
              if (take) player.toggle(takeKey, () => player.playBlob(take, takeKey));
              else if (saved && savedKey) player.toggle(savedKey, () => player.play(saved.id, saved.version));
            }}
          >
            {showPlaying ? <IconPause size={20} /> : <IconPlay size={20} />}
          </button>
        )}
      </div>
      {recorder.error && <div className="error-box">{recorder.error}</div>}
      {!recording && hasSomething && <SpeedControl />}
    </div>
  );
}
