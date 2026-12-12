import type { ReactNode } from 'react';
import { YOU_LABEL, type You } from '../data/types';
import { useNav } from '../lib/nav';
import { IconBack, IconClose } from './icons';

export function PageHeader({
  title,
  subtitle,
  close,
  right,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  close?: boolean;
  right?: ReactNode;
}) {
  const { back } = useNav();
  return (
    <header className="page-header">
      <button className="icon-btn" onClick={back} aria-label={close ? 'Close' : 'Back'}>
        {close ? <IconClose /> : <IconBack />}
      </button>
      <div className="page-header-text">
        <h1>{title}</h1>
        {subtitle && <div className="page-header-sub">{subtitle}</div>}
      </div>
      {right ?? <span className="icon-btn-spacer" />}
    </header>
  );
}

export function YouChip({ you }: { you?: You }) {
  if (!you) return null;
  return <span className={`chip chip-${you}`}>you = {YOU_LABEL[you]}</span>;
}

export function Progress({ value, max, tone = 'red' }: { value: number; max: number; tone?: 'red' | 'green' | 'gold' }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={`progress progress-${tone}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: ReactNode }[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={String(o.value)}
          role="radio"
          aria-checked={o.value === value}
          className={o.value === value ? 'on' : ''}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function timeAgo(t: number, now = Date.now()): string {
  const mins = Math.round((now - t) / 60000);
  if (mins < 2) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return plural(hrs, 'hour') + ' ago';
  const days = Math.round(hrs / 24);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}
