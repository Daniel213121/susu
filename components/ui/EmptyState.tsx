'use client';
import { ReactNode } from 'react';
import { NotificationsIcon } from '@/components/icons/Icons';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  message?: string;
}

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4">
      <div className="w-14 h-14 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#94A3B8] mb-3">
        {icon ?? <NotificationsIcon className="w-7 h-7" />}
      </div>
      <p className="font-display font-semibold text-[#334155]">{title}</p>
      {message && <p className="text-sm text-[#94A3B8] mt-1 max-w-xs">{message}</p>}
    </div>
  );
}
