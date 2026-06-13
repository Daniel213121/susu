'use client';
import { progressColor } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  target: number;
  height?: string;
  color?: string;
}

export function ProgressBar({ value, target, height = 'h-1.5', color }: ProgressBarProps) {
  const pct = target > 0 ? Math.min(100, Math.round((value / target) * 100)) : 0;
  return (
    <div className={`w-full bg-[#F1F5F9] rounded-full overflow-hidden ${height}`}>
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${pct}%`, background: color ?? progressColor(pct) }}
      />
    </div>
  );
}
