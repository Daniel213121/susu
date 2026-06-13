'use client';
import { getInitials } from '@/lib/utils';

type Size = 'xs' | 'sm' | 'md' | 'lg';
type Role = 'admin' | 'agent' | 'customer';

interface AvatarProps {
  name: string;
  role?: Role;
  size?: Size;
  className?: string;
}

const sizes: Record<Size, string> = {
  xs: 'w-8 h-8 text-[11px]',
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-lg',
};

const roleColors: Record<Role, string> = {
  admin:    'bg-[#EBF2FF] text-[#1A56DB]',
  agent:    'bg-amber-100 text-amber-700',
  customer: 'bg-emerald-100 text-emerald-700',
};

export function Avatar({ name, role, size = 'md', className = '' }: AvatarProps) {
  const color = role ? roleColors[role] : 'bg-emerald-100 text-emerald-700';
  return (
    <div className={`rounded-full flex items-center justify-center font-display font-semibold flex-shrink-0 ${sizes[size]} ${color} ${className}`}>
      {getInitials(name)}
    </div>
  );
}
