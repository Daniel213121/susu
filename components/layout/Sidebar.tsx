'use client';
import Link from 'next/link';
import { ComponentType } from 'react';
import { useRouter } from 'next/navigation';
import {
  SusuLogoIcon, LogoutIcon,
  DashboardIcon, CustomersIcon, AgentsIcon, MapIcon,
  ContributionsIcon, PaymentsIcon, LoansIcon, ReportsIcon,
  SettingsIcon, HelpIcon,
  CollectIcon, HistoryIcon,
} from '@/components/icons/Icons';
import { Avatar } from '@/components/ui/Avatar';
import { logout } from '@/lib/auth';

export type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  highlight?: boolean;
};

export type NavGroup = {
  group: string;
  items: NavItem[];
};

// ─── Nav configs ─────────────────────────────────────────────────────────────

export const ADMIN_NAV: NavGroup[] = [
  {
    group: 'Main',
    items: [
      { label: 'Dashboard',       href: '/admin/dashboard',      icon: DashboardIcon },
      { label: 'Customers',       href: '/admin/customers',       icon: CustomersIcon },
      { label: 'Agents',          href: '/admin/agents',          icon: AgentsIcon },
      { label: 'Zones',           href: '/admin/zones',           icon: MapIcon },
    ],
  },
  {
    group: 'Transactions',
    items: [
      { label: 'Contributions',   href: '/admin/contributions',   icon: ContributionsIcon },
      { label: 'Payouts',         href: '/admin/payments',        icon: PaymentsIcon },
      { label: 'Loans',           href: '/admin/loans',           icon: LoansIcon },
    ],
  },
  {
    group: 'Manage',
    items: [
      { label: 'Reports',         href: '/admin/reports',         icon: ReportsIcon },
      { label: 'Settings',        href: '/admin/settings',        icon: SettingsIcon },
      { label: 'Help & Support',  href: '/admin/support',         icon: HelpIcon },
    ],
  },
];

export const AGENT_NAV: NavGroup[] = [
  {
    group: 'Main',
    items: [
      { label: 'Dashboard',         href: '/agent/dashboard',   icon: DashboardIcon },
      { label: 'My Customers',      href: '/agent/customers',   icon: CustomersIcon },
    ],
  },
  {
    group: 'Collections',
    items: [
      { label: 'Record Collection', href: '/agent/collect',     icon: CollectIcon, highlight: true },
      { label: 'History',           href: '/agent/history',     icon: HistoryIcon },
    ],
  },
  {
    group: 'Account',
    items: [
      { label: 'Daily Reports',     href: '/agent/reports',     icon: ReportsIcon },
      { label: 'Help & Support',    href: '/agent/support',     icon: HelpIcon },
    ],
  },
];

export const CUSTOMER_NAV: NavGroup[] = [
  {
    group: 'My Account',
    items: [
      { label: 'Dashboard',         href: '/customer/dashboard',      icon: DashboardIcon },
      { label: 'Contributions',     href: '/customer/contributions',  icon: ContributionsIcon },
      { label: 'Payouts',           href: '/customer/payments',       icon: PaymentsIcon },
      { label: 'My Loans',          href: '/customer/loans',          icon: LoansIcon },
      { label: 'Help & Support',    href: '/customer/support',        icon: HelpIcon },
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

interface SidebarProps {
  nav: NavGroup[];
  user: { name: string; role: string };
  role: string;
  path: string;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ nav, user, role, path, open, onClose }: SidebarProps) {
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push('/');
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-[#0F172A]/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-white z-50 flex flex-col shadow-[2px_0_8px_rgba(0,0,0,0.06)] transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-16 border-b border-[#F1F5F9] px-5 flex items-center gap-3 flex-shrink-0">
          <SusuLogoIcon className="w-9 h-9 text-[#1A56DB]" />
          <div>
            <p className="font-display font-bold text-[#0F172A] text-lg leading-none">XYZ Susu</p>
            <p className="text-[#1A56DB] text-[10px] font-medium uppercase tracking-[0.18em] mt-0.5">Limited</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 no-scrollbar">
          {nav.map((group, gi) => (
            <div key={group.group}>
              <p className={`text-[10px] font-semibold text-[#94A3B8] uppercase tracking-widest px-3 mb-2 ${gi === 0 ? 'mt-0' : 'mt-5'}`}>
                {group.group}
              </p>
              {group.items.map(item => {
                const active = path.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 mb-0.5 ${
                      active
                        ? 'bg-[#EBF2FF] text-[#1A56DB] font-semibold'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-0 inset-y-2 w-1 bg-[#1A56DB] rounded-full" />
                    )}
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 ${
                        item.highlight && !active ? 'text-[#1A56DB]' : ''
                      }`}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User card */}
        <div className="p-3 border-t border-[#F1F5F9] flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F8FAFC] transition-colors flex-1 min-w-0">
              <Avatar name={user.name} role={role as 'admin' | 'agent' | 'customer'} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#334155] truncate">{user.name}</p>
                <p className="text-xs text-[#94A3B8] capitalize">{user.role}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Log out"
              className="p-2 rounded-xl text-[#94A3B8] hover:text-[#EF4444] transition-colors flex-shrink-0"
            >
              <LogoutIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
