'use client';
import { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'success' | 'danger-ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const variants: Record<Variant, string> = {
  'primary':      'bg-[#1A56DB] text-white hover:bg-[#1239A5] shadow-sm',
  'secondary':    'bg-white text-[#1A56DB] border-2 border-[#1A56DB] hover:bg-[#EBF2FF]',
  'danger':       'bg-[#EF4444] text-white hover:bg-red-600 shadow-sm',
  'ghost':        'bg-transparent text-[#1A56DB] hover:bg-[#EBF2FF]',
  'success':      'bg-[#10B981] text-white hover:bg-emerald-600 shadow-sm',
  'danger-ghost': 'bg-transparent text-[#EF4444] hover:bg-red-50',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-8 py-3 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className = '',
  type = 'button',
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`font-body font-medium inline-flex items-center justify-center gap-2 rounded-full transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
