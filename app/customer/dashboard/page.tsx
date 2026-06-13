'use client';
import { PageHeader }    from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge }         from '@/components/ui/Badge';
import { Avatar }        from '@/components/ui/Avatar';
import { DataTable }     from '@/components/ui/DataTable';
import { RingProgress }  from '@/components/ui/RingProgress';
import { PhoneIcon, EmailIcon, LocationIcon, ContributionsIcon } from '@/components/icons/Icons';
import { MOCK_CUSTOMERS, MOCK_AGENTS, CUST_2025, type Contribution } from '@/lib/data';
import { formatCurrency, formatShortDate, progressColor } from '@/lib/utils';

const CUSTOMER       = MOCK_CUSTOMERS[0];
const CUSTOMER_AGENT = MOCK_AGENTS[0];

const recentCols = [
  { key: 'week',   header: 'Week' },
  { key: 'date',   header: 'Date',   render: (r: Contribution) => <span className="text-[#94A3B8]">{formatShortDate(r.date)}</span> },
  { key: 'amount', header: 'Amount', align: 'right' as const,
    render: (r: Contribution) => <span className="font-mono font-medium">{formatCurrency(r.amount)}</span> },
  { key: 'status', header: 'Status',
    render: (r: Contribution) => <Badge status={r.status} dot /> },
];

export default function CustomerDashboard() {
  const paid    = CUST_2025.filter(c => c.status === 'paid').length;
  const total   = CUST_2025.length;
  const mayPct  = Math.round((paid / total) * 100);

  return (
    <>
      <PageHeader title="My Dashboard" subtitle={`Welcome back, ${CUSTOMER.name}`} />

      {/* Hero balance card */}
      <div className="relative bg-gradient-to-br from-[#1239A5] via-[#1A56DB] to-[#0EA5E9] rounded-[16px] p-5 sm:p-6 mb-6 overflow-hidden text-white">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5" />
        <div className="absolute right-20 bottom-2 w-28 h-28 rounded-full bg-white/[0.06]" />
        <div className="relative">
          <p className="text-white/60 text-xs sm:text-sm">Current Balance</p>
          <p className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">
            {formatCurrency(CUSTOMER.balance)}
          </p>
          <p className="text-white/60 text-xs mt-1">Next payout: {formatShortDate(CUSTOMER.nextPayout)}</p>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-white/15 rounded-xl p-3">
              <p className="text-white/60 text-xs">Per Collection</p>
              <p className="font-display font-bold text-white text-sm sm:text-base">{formatCurrency(CUSTOMER.monthlyAmount)}</p>
              <p className="text-white/50 text-[10px] capitalize mt-0.5">{CUSTOMER.frequency}</p>
            </div>
            <div className="bg-white/15 rounded-xl p-3">
              <p className="text-white/60 text-xs">Total Contributions</p>
              <p className="font-display font-bold text-white text-sm sm:text-base">{CUSTOMER.totalContributions}</p>
              <p className="text-white/50 text-[10px] mt-0.5">all time</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3 status cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {/* May Contributions */}
        <Card>
          <p className="text-sm font-semibold text-[#0F172A] mb-3">May Contributions</p>
          <div className="flex items-center gap-4">
            <RingProgress
              pct={mayPct} size={68} stroke={7}
              trackColor="#F1F5F9" barColor={progressColor(mayPct)}
              label={<span className="font-bold text-xs" style={{ color: progressColor(mayPct) }}>{mayPct}%</span>}
            />
            <div>
              <p className="font-display font-bold text-2xl text-[#0F172A]">{paid}/{total}</p>
              <p className="text-xs text-[#94A3B8]">weeks paid</p>
            </div>
          </div>
        </Card>

        {/* On-Time Rate */}
        <Card>
          <p className="text-sm font-semibold text-[#0F172A] mb-3">On-Time Rate</p>
          <p className="font-display font-bold text-4xl text-emerald-500 mt-1">96%</p>
          <p className="text-xs text-[#94A3B8] mt-1">All time average</p>
        </Card>

        {/* Saving Streak */}
        <Card>
          <p className="text-sm font-semibold text-[#0F172A] mb-3">Saving Streak</p>
          <p className="font-display font-bold text-4xl text-[#0F172A] mt-1">🔥 8</p>
          <p className="text-xs text-[#94A3B8] mt-1">Consecutive weeks</p>
        </Card>
      </div>

      {/* Recent contributions + Agent contact */}
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader title="Recent Contributions" subtitle="Your latest payment records" />
          <DataTable<Contribution>
            columns={recentCols}
            data={CUST_2025.slice(0, 6)}
          />
        </Card>

        <Card>
          <CardHeader title="My Agent" />
          <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#F1F5F9]">
            <Avatar name={CUSTOMER_AGENT.name} role="agent" size="md" />
            <div className="min-w-0">
              <p className="font-semibold text-[#0F172A] truncate">{CUSTOMER_AGENT.name}</p>
              <Badge status={CUSTOMER_AGENT.status} dot />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-sm text-[#475569]">
              <LocationIcon className="w-4 h-4 text-[#94A3B8] flex-shrink-0" />
              {CUSTOMER_AGENT.zone}
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#475569]">
              <PhoneIcon className="w-4 h-4 text-[#94A3B8] flex-shrink-0" />
              <span suppressHydrationWarning>{CUSTOMER_AGENT.phone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#475569]">
              <EmailIcon className="w-4 h-4 text-[#94A3B8] flex-shrink-0" />
              <span className="truncate">{CUSTOMER_AGENT.email}</span>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
            <p className="text-xs text-[#94A3B8]">Questions about your account? Contact your agent directly.</p>
          </div>
        </Card>
      </div>
    </>
  );
}
