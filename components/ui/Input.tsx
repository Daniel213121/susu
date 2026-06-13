'use client';
import { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  rightEl?: ReactNode;
  className?: string;
}

export function Input({ label, icon, rightEl, required, className = '', ...rest }: InputProps) {
  return (
    <div className={className}>
      {label && (
        <label className="text-sm font-medium text-[#334155] mb-1.5 block">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">
            {icon}
          </div>
        )}
        <input
          required={required}
          className={`w-full rounded-xl border border-[#E2E8F0] bg-white text-sm text-[#0F172A] placeholder:text-[#94A3B8] py-2.5 transition-colors focus:outline-none focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15 ${icon ? 'pl-10' : 'pl-3.5'} ${rightEl ? 'pr-10' : 'pr-3.5'}`}
          {...rest}
        />
        {rightEl && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            {rightEl}
          </div>
        )}
      </div>
    </div>
  );
}
