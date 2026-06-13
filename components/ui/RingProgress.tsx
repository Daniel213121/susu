'use client';
import { ReactNode } from 'react';

interface RingProgressProps {
  pct: number;
  size?: number;
  stroke?: number;
  trackColor?: string;
  barColor?: string;
  label?: ReactNode;
  labelClass?: string;
}

export function RingProgress({
  pct,
  size = 120,
  stroke = 10,
  trackColor = '#FFFFFF20',
  barColor = '#FFFFFF',
  label,
  labelClass,
}: RingProgressProps) {
  const r      = (size - stroke) / 2;
  const c      = 2 * Math.PI * r;
  const fill   = Math.min(1, Math.max(0, pct / 100));
  const offset = c * (1 - fill);
  const mid    = size / 2;

  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        <circle cx={mid} cy={mid} r={r} stroke={trackColor} strokeWidth={stroke} fill="none" />
        <circle
          cx={mid}
          cy={mid}
          r={r}
          stroke={barColor}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${mid} ${mid})`}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      {label !== undefined && (
        <div className={`absolute inset-0 flex items-center justify-center ${labelClass ?? ''}`}>
          {label}
        </div>
      )}
    </div>
  );
}
