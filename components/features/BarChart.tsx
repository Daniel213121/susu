'use client';
import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';

interface BarChartData {
  month:      string;
  collected:  number;
  pending?:   number;
  rate?:      number;
}

interface BarChartProps {
  data:     BarChartData[];
  height?:  number;
}

export function BarChart({ data, height = 260 }: BarChartProps) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map(d => d.collected), 1);

  return (
    <div className="w-full" style={{ height }}>
      {/* Bars area */}
      <div
        className="flex items-end justify-around px-1 gap-1"
        style={{ height: 'calc(100% - 28px)' }}
      >
        {data.map((d, i) => {
          const barH    = Math.max((d.collected / max) * 100, 1.5);
          const isHov   = hover === i;
          const dimmed  = hover !== null && !isHov;
          return (
            <div
              key={d.month}
              className="relative flex-1 flex flex-col items-center justify-end h-full"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              {/* Tooltip */}
              {isHov && (
                <div className="absolute top-0 -translate-y-full -mt-2 z-10 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 shadow-xl whitespace-nowrap pointer-events-none left-1/2 -translate-x-1/2">
                  <p className="text-xs font-semibold text-[#0F172A]">{d.month}</p>
                  <p className="text-sm font-bold text-[#1A56DB] mt-0.5">{formatCurrency(d.collected)}</p>
                  {d.rate   != null && <p className="text-xs text-[#94A3B8]">Rate: {d.rate}%</p>}
                  {d.pending != null && <p className="text-xs text-amber-500">Pending: {formatCurrency(d.pending)}</p>}
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-b border-r border-[#E2E8F0] rotate-45 -mt-1" />
                </div>
              )}

              {/* Bar */}
              <div
                className="w-full max-w-[56px] rounded-t-lg cursor-pointer transition-opacity duration-150"
                style={{
                  height:     `${barH}%`,
                  background: isHov
                    ? 'linear-gradient(to top, #1239A5, #0EA5E9)'
                    : 'linear-gradient(to top, #1A56DB, #60A5FA)',
                  opacity: dimmed ? 0.35 : 1,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Month labels */}
      <div className="flex justify-around px-1 mt-2 gap-1">
        {data.map((d, i) => (
          <div key={d.month} className="flex-1 flex justify-center">
            <p className={`text-[11px] font-medium transition-colors ${hover === i ? 'text-[#1A56DB]' : 'text-[#94A3B8]'}`}>
              {d.month}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
