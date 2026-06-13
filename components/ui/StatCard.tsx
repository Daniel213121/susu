'use client';
import { ReactNode } from 'react';
import { TrendUpIcon, TrendDownIcon } from '@/components/icons/Icons';

type TrendDir = 'up' | 'down' | 'neutral';
type Variant = 'default' | 'primary';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  trend?: string;
  trendDir?: TrendDir;
  variant?: Variant;
}

const trendColors: Record<TrendDir, string> = {
  up:      'text-[#10B981]',
  down:    'text-[#EF4444]',
  neutral: 'text-[#94A3B8]',
};

export function StatCard({ icon, label, value, trend, trendDir = 'neutral', variant = 'default' }: StatCardProps) {
  const isPrimary = variant === 'primary';
  return (
    <div className={`rounded-[12px] border p-3.5 sm:p-5 ${isPrimary ? 'bg-gradient-to-br from-[#1A56DB] to-[#0EA5E9] border-transparent shadow-md' : 'bg-white border-[#F1F5F9] shadow-[0_1px_3px_rgba(0,0,0,0.08)]'}`}>
      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center ${isPrimary ? 'bg-white/20 text-white' : 'bg-[#EBF2FF] text-[#1A56DB]'}`}>
        {icon}
      </div>
      <p className={`text-xs sm:text-sm mt-3 sm:mt-4 font-medium ${isPrimary ? 'text-white/80' : 'text-[#475569]'}`}>{label}</p>
      <p className={`font-display font-bold text-base sm:text-xl lg:text-2xl mt-0.5 sm:mt-1 leading-tight ${isPrimary ? 'text-white' : 'text-[#0F172A]'}`}>{value}</p>
      {trend && (
        <div className={`flex items-center gap-1 mt-1 text-xs ${isPrimary ? 'text-white/70' : trendColors[trendDir]}`}>
          {trendDir === 'up'   && <TrendUpIcon   className="w-3.5 h-3.5" />}
          {trendDir === 'down' && <TrendDownIcon className="w-3.5 h-3.5" />}
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}
