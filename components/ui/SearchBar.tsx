'use client';
import { SearchIcon } from '@/components/icons/Icons';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search...', className = '' }: SearchBarProps) {
  return (
    <div className={`relative ${className}`}>
      <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-[#E2E8F0] bg-white text-sm text-[#0F172A] placeholder:text-[#94A3B8] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
      />
    </div>
  );
}
