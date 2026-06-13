'use client';
import { SelectHTMLAttributes } from 'react';
import { ChevronDownIcon } from '@/components/icons/Icons';

type OptionInput = string | { value: string; label: string };

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: OptionInput[];
  className?: string;
}

function normalize(o: OptionInput): { value: string; label: string } {
  return typeof o === 'string' ? { value: o, label: o } : o;
}

export function Select({ label, options, required, className = '', ...rest }: SelectProps) {
  return (
    <div className={className}>
      {label && (
        <label className="text-sm font-medium text-[#334155] mb-1.5 block">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          required={required}
          className="w-full appearance-none rounded-xl border border-[#E2E8F0] bg-white text-sm text-[#0F172A] pl-3.5 pr-9 py-2.5 cursor-pointer focus:outline-none focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
          {...rest}
        >
          {options.map(o => {
            const { value, label: optLabel } = normalize(o);
            return <option key={value} value={value}>{optLabel}</option>;
          })}
        </select>
        <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] pointer-events-none" />
      </div>
    </div>
  );
}
