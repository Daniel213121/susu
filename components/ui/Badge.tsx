'use client';
import { ReactNode } from 'react';
import { getStatusColor } from '@/lib/utils';

interface BadgeProps {
  status?: string;
  children?: ReactNode;
  className?: string;
  dot?: boolean;
}

function capitalize(s?: string) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function Badge({ status = '', children, className = '', dot }: BadgeProps) {
  const colorClass = getStatusColor(status);
  const label = children ?? capitalize(status);
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium font-body whitespace-nowrap ${colorClass} ${className}`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />}
      {label}
    </span>
  );
}
