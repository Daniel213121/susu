'use client';
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  MenuIcon, NotificationsIcon, ChevronDownIcon,
  UserIcon, SettingsIcon, LogoutIcon,
} from '@/components/icons/Icons';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { logout } from '@/lib/auth';

interface TopbarProps {
  user: { name: string; role: string };
  role: string;
  crumb?: string;
  onMenu: () => void;
}

function notifHref(role: string) {
  if (role === 'customer') return '/customer/notifications';
  if (role === 'admin')    return '/admin/notifications';
  return '/agent/dashboard';
}

function profileHref(role: string) {
  if (role === 'customer') return '/customer/profile';
  if (role === 'admin')    return '/admin/settings';
  return '/agent/profile';
}

export function Topbar({ user, role, crumb, onMenu }: TopbarProps) {
  const router = useRouter();
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  function handleLogout() {
    logout();
    router.push('/');
  }

  const href = profileHref(role);

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-white border-b border-[#F1F5F9] z-40 px-4 flex items-center gap-3">
      {/* Left */}
      <button
        type="button"
        onClick={onMenu}
        className="lg:hidden p-1 text-[#475569] hover:text-[#0F172A] transition-colors"
      >
        <MenuIcon className="w-5 h-5" />
      </button>
      {crumb && (
        <p className="hidden sm:block text-sm text-[#94A3B8]">{crumb}</p>
      )}

      {/* Right */}
      <div className="ml-auto flex items-center gap-2">
        {/* Notifications bell */}
        <Link
          href={notifHref(role)}
          className="relative p-2 text-[#475569] hover:text-[#0F172A] transition-colors rounded-full hover:bg-[#F1F5F9]"
        >
          <NotificationsIcon className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#EF4444] rounded-full flex items-center justify-center text-white text-[8px] font-bold leading-none">
            3
          </span>
        </Link>

        <div className="w-px h-6 bg-[#E2E8F0]" />

        {/* User dropdown */}
        <div ref={dropRef} className="relative">
          <button
            type="button"
            onClick={() => setDropOpen(v => !v)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-[#F1F5F9] transition-colors"
          >
            <Avatar name={user.name} role={role as 'admin' | 'agent' | 'customer'} size="sm" />
            <span className="hidden sm:block text-sm font-medium text-[#334155]">{user.name}</span>
            <Badge status={role} className="hidden sm:inline-flex capitalize" />
            <ChevronDownIcon className="w-4 h-4 text-[#94A3B8]" />
          </button>

          {dropOpen && (
            <div className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-xl border border-[#F1F5F9] w-48 py-2 z-50 animate-fade-in-up">
              <Link
                href={href}
                onClick={() => setDropOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-[#334155] hover:bg-[#F8FAFC] transition-colors"
              >
                <UserIcon className="w-4 h-4 text-[#94A3B8]" />
                My Profile
              </Link>
              <Link
                href={href}
                onClick={() => setDropOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-[#334155] hover:bg-[#F8FAFC] transition-colors"
              >
                <SettingsIcon className="w-4 h-4 text-[#94A3B8]" />
                Settings
              </Link>
              <hr className="my-2 border-[#F1F5F9]" />
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#EF4444] hover:bg-red-50 transition-colors"
              >
                <LogoutIcon className="w-4 h-4" />
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
