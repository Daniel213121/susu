'use client';
import { PageHeader }  from '@/components/ui/PageHeader';
import { StatCard }    from '@/components/ui/StatCard';
import { Card, CardHeader } from '@/components/ui/Card';
import { DataTable }   from '@/components/ui/DataTable';
import { Badge }       from '@/components/ui/Badge';
import { Button }      from '@/components/ui/Button';
import { Avatar }      from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  DownloadIcon, WalletIcon, CustomersIcon, ReportsIcon,
  PaymentsIcon, AgentsIcon,
} from '@/components/icons/Icons';
import {
  ADMIN_STATS, MOCK_CONTRIBUTIONS, MOCK_AGENTS, MOCK_PAYOUTS,
  type Contribution, type Payout, type Agent,
} from '@/lib/data';
import { formatCurrency, formatShortDate, progressColor } from '@/lib/utils';

// ── Recent contributions columns ──────────────────────────────────────────────

const contribColumns = [
  { key: 'customerName', header: 'Customer' },
  { key: 'agentName',    header: 'Agent' },
  {
    key: 'amount', header: 'Amount', align: 'right' as const,
    render: (row: Contribution) => (
      <span className="font-mono text-[#0F172A] font-medium">{formatCurrency(row.amount)}</span>
    ),
  },
  {
    key: 'date', header: 'Date',
    render: (row: Contribution) => (
      <span className="text-[#94A3B8]">{formatShortDate(row.date)}</span>
    ),
  },
  {
    key: 'status', header: 'Status',
    render: (row: Contribution) => <Badge status={row.status} dot />,
  },
];

// ── Outstanding columns ───────────────────────────────────────────────────────

const outstandingColumns = [
  { key: 'customerName', header: 'Customer' },
  {
    key: 'amount', header: 'Amount', align: 'right' as const,
    render: (row: Contribution) => (
      <span className="font-mono text-[#0F172A] font-medium">{formatCurrency(row.amount)}</span>
    ),
  },
  {
    key: 'status', header: 'Status',
    render: (row: Contribution) => <Badge status={row.status} dot />,
  },
  {
    key: 'note', header: 'Note',
    render: (row: Contribution) => (
      <span className="text-[#94A3B8] text-xs">{row.note || '—'}</span>
    ),
  },
];

// ── Upcoming payouts columns ──────────────────────────────────────────────────

const payoutColumns = [
  { key: 'customerName', header: 'Customer' },
  {
    key: 'amount', header: 'Amount', align: 'right' as const,
    render: (row: Payout) => (
      <span className="font-mono text-[#0F172A] font-medium">{formatCurrency(row.amount)}</span>
    ),
  },
  {
    key: 'scheduledDate', header: 'Date',
    render: (row: Payout) => (
      <span className="text-[#94A3B8]">{formatShortDate(row.scheduledDate)}</span>
    ),
  },
  {
    key: 'status', header: 'Status',
    render: (row: Payout) => <Badge status={row.status} dot />,
  },
];

// ─────────────────────────────────────────────────────────────────────────────

const outstanding   = MOCK_CONTRIBUTIONS.filter(c => c.status === 'overdue' || c.status === 'pending');
const upcomingPayouts = MOCK_PAYOUTS.filter(p => p.status === 'scheduled');
const recentContribs  = MOCK_CONTRIBUTIONS.slice(0, 10);

export default function AdminDashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="XYZ Susu overview for May 2025"
        action={
          <Button variant="secondary" size="sm" icon={<DownloadIcon className="w-4 h-4" />}>
            Export
          </Button>
        }
      />

      {/* ── Stat cards ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <StatCard
          variant="primary"
          icon={<WalletIcon className="w-5 h-5" />}
          label="Collected This Month"
          value={formatCurrency(ADMIN_STATS.totalCollectedThisMonth)}
          trend="+9.9% vs April"
          trendDir="up"
        />
        <StatCard
          icon={<ReportsIcon className="w-5 h-5" />}
          label="Collection Rate"
          value={`${ADMIN_STATS.collectionRatePercent}%`}
          trend="−1% vs April"
          trendDir="down"
        />
        <StatCard
          icon={<CustomersIcon className="w-5 h-5" />}
          label="Active Customers"
          value={ADMIN_STATS.totalCustomers}
          trend="Stable"
          trendDir="neutral"
        />
        <StatCard
          icon={<PaymentsIcon className="w-5 h-5" />}
          label="Payouts This Month"
          value={formatCurrency(ADMIN_STATS.totalPayoutsThisMonth)}
          trend="2 completed"
          trendDir="neutral"
        />
      </div>

      {/* ── Recent contributions + Agent performance ─────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-5 mb-5">

        {/* Recent contributions */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Contributions"
            subtitle="Last 10 transactions across all agents"
            action={
              <Badge status="active">{recentContribs.filter(c => c.status === 'paid').length} paid</Badge>
            }
          />
          <DataTable<Contribution>
            columns={contribColumns}
            data={recentContribs}
          />
        </Card>

        {/* Agent performance */}
        <Card>
          <CardHeader
            title="Agent Performance"
            subtitle="Today's collections vs target"
          />
          <div className="space-y-1 divide-y divide-[#F1F5F9]">
            {MOCK_AGENTS.map((agent: Agent) => {
              const pct = agent.todayTarget > 0
                ? Math.min(100, Math.round((agent.todayCollected / agent.todayTarget) * 100))
                : 0;
              return (
                <div key={agent.id} className="flex items-start gap-3 py-3 first:pt-0">
                  <Avatar name={agent.name} role="agent" size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-sm font-medium text-[#0F172A] truncate">{agent.name}</p>
                      <span className="text-xs font-semibold ml-2 flex-shrink-0" style={{ color: progressColor(pct) }}>
                        {pct}%
                      </span>
                    </div>
                    <ProgressBar
                      value={agent.todayCollected}
                      target={agent.todayTarget}
                      height="h-1.5"
                      color={progressColor(pct)}
                    />
                    <p className="text-[11px] text-[#94A3B8] mt-1">
                      {formatCurrency(agent.todayCollected)} / {formatCurrency(agent.todayTarget)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

      </div>

      {/* ── Outstanding payments + Upcoming payouts ──────────────────────── */}
      <div className="grid lg:grid-cols-2 gap-5">

        {/* Outstanding payments */}
        <Card>
          <CardHeader
            title="Outstanding Payments"
            subtitle="Overdue and pending contributions"
            action={
              <Badge status="overdue">{outstanding.length}</Badge>
            }
          />
          <DataTable<Contribution>
            columns={outstandingColumns}
            data={outstanding}
            emptyMessage="No outstanding payments"
          />
        </Card>

        {/* Upcoming payouts */}
        <Card>
          <CardHeader
            title="Upcoming Payouts"
            subtitle="Scheduled for the next 60 days"
            action={
              <Badge status="scheduled">{upcomingPayouts.length}</Badge>
            }
          />
          <DataTable<Payout>
            columns={payoutColumns}
            data={upcomingPayouts}
            emptyMessage="No upcoming payouts"
          />
        </Card>

      </div>
    </>
  );
}
