import { MOCK_AGENTS, MOCK_CUSTOMERS } from './data';

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatCurrency(n: number): string {
  const sign = n < 0 ? '−' : '';
  const [intPart, decPart] = Math.abs(n).toFixed(2).split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${sign}GH₵ ${withCommas}.${decPart}`;
}

export const MONTHS_FULL = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
export const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const;
export const DAYS_SHORT  = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function parseDate(d: string): Date {
  const [y, m, day] = d.split('-').map(Number);
  return new Date(y, m - 1, day);
}

export function formatDate(d: string): string {
  const date = parseDate(d);
  return `${DAYS_SHORT[date.getDay()]}, ${date.getDate()} ${MONTHS_FULL[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatShortDate(d: string): string {
  const date = parseDate(d);
  return `${date.getDate()} ${MONTHS_FULL[date.getMonth()]} ${date.getFullYear()}`;
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'paid':
    case 'active':
    case 'completed':
    case 'confirmed':
    case 'submitted':
      return 'bg-emerald-50 text-emerald-600';
    case 'pending':
      return 'bg-amber-50 text-amber-600';
    case 'scheduled':
      return 'bg-blue-50 text-[#1A56DB]';
    case 'overdue':
    case 'missed':
    case 'error':
      return 'bg-red-50 text-[#EF4444]';
    case 'inactive':
    case 'cancelled':
      return 'bg-slate-100 text-slate-500';
    default:
      return 'bg-slate-100 text-slate-500';
  }
}

export function progressColor(pct: number): string {
  if (pct < 50) return '#EF4444';
  if (pct < 80) return '#F59E0B';
  return '#10B981';
}

export function agentById(id: string) {
  return MOCK_AGENTS.find(a => a.id === id);
}

export function customerById(id: string) {
  return MOCK_CUSTOMERS.find(c => c.id === id);
}

export function addMonths(dateStr: string, n: number): string {
  const date = parseDate(dateStr);
  date.setMonth(date.getMonth() + n);
  const y  = date.getFullYear();
  const m  = String(date.getMonth() + 1).padStart(2, '0');
  const d  = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
