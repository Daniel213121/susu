'use client';
import { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  className?: string;
}

export function Textarea({ label, required, className = '', ...rest }: TextareaProps) {
  return (
    <div className={className}>
      {label && (
        <label className="text-sm font-medium text-[#334155] mb-1.5 block">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <textarea
        required={required}
        className="w-full rounded-xl border border-[#E2E8F0] bg-white text-sm text-[#0F172A] placeholder:text-[#94A3B8] px-3.5 py-2.5 resize-none transition-colors focus:outline-none focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
        {...rest}
      />
    </div>
  );
}
