'use client';
import { useState } from 'react';
import { PageHeader }  from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }      from '@/components/ui/Button';
import { Badge }       from '@/components/ui/Badge';
import { Avatar }      from '@/components/ui/Avatar';
import { DataTable }   from '@/components/ui/DataTable';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DownloadIcon, ReportsIcon } from '@/components/icons/Icons';
import {
  MONTHLY_COLLECTIONS, MOCK_CONTRIBUTIONS, MOCK_AGENTS,
  type MonthlyCollection, type Contribution, type Agent,
} from '@/lib/data';
import { formatCurrency, formatShortDate, progressColor } from '@/lib/utils';

// ── Bar Chart ─────────────────────────────────────────────────────────────────

function BarChart({ data }: { data: MonthlyCollection[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const maxVal = Math.max(...data.map(d => d.collected));

  return (
    <div className="flex items-end justify-around gap-3 px-2 h-48 relative">
      {data.map((d, i) => {
        const pct  = maxVal > 0 ? (d.collected / maxVal) * 100 : 0;
        const isHv = hovered === i;
        return (
          <div
            key={d.month}
            className="relative flex flex-col items-center flex-1 h-full justify-end"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Tooltip */}
            {isHv && (
              <div className="absolute bottom-full mb-2 bg-[#0F172A] text-white text-xs px-2.5 py-1.5 rounded-lg whitespace-nowrap z-10 pointer-events-none shadow-lg">
                <p className="font-semibold">{d.month} 2025</p>
                <p>{formatCurrency(d.collected)}</p>
                <p className="text-white/60">Rate: {d.rate}%</p>
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 bg-[#0F172A] rotate-45 -mt-1" />
              </div>
            )}
            {/* Bar */}
            <div
              className="w-full rounded-t-lg cursor-pointer transition-all duration-200"
              style={{
                height:     `${pct}%`,
                background: isHv
                  ? 'linear-gradient(to top, #1239A5, #0EA5E9)'
                  : 'linear-gradient(to top, #1A56DB, #60A5FA)',
                opacity:    hovered !== null && !isHv ? 0.45 : 1,
                minHeight:  4,
              }}
            />
            {/* Label */}
            <p className="text-[11px] text-[#94A3B8] mt-2 font-medium">{d.month}</p>
          </div>
        );
      })}
    </div>
  );
}

// ── Contribution summary row ──────────────────────────────────────────────────

function ContributionSummary({ contributions }: { contributions: Contribution[] }) {
  const total  = contributions.length;
  const paid   = contributions.filter(c => c.status === 'paid').length;
  const bad    = contributions.filter(c => c.status === 'overdue' || c.status === 'missed').length;
  const amount = contributions.reduce((s, c) => s + c.amount, 0);
  return (
    <div className="flex flex-wrap gap-4 py-3 px-1 mb-4 border-b border-[#F1F5F9]">
      {[
        { label: 'Total',   value: `${total} records` },
        { label: 'Paid',    value: `${paid}` },
        { label: 'Issues',  value: `${bad}` },
        { label: 'Amount',  value: formatCurrency(amount) },
      ].map(s => (
        <div key={s.label} className="text-sm">
          <span className="text-[#94A3B8]">{s.label}: </span>
          <span className="font-semibold text-[#0F172A]">{s.value}</span>
        </div>
      ))}
    </div>
  );
}

// ── DataTable columns ─────────────────────────────────────────────────────────

const contribCols = [
  { key: 'customerName', header: 'Customer',
    render: (r: Contribution) => <span className="font-medium text-[#0F172A]">{r.customerName}</span> },
  { key: 'agentName',    header: 'Agent',
    render: (r: Contribution) => <span className="text-[#475569]">{r.agentName}</span> },
  { key: 'week',         header: 'Week' },
  { key: 'date',         header: 'Date',
    render: (r: Contribution) => <span className="text-[#94A3B8]">{formatShortDate(r.date)}</span> },
  { key: 'amount',       header: 'Amount', align: 'right' as const,
    render: (r: Contribution) => <span className="font-mono font-medium">{formatCurrency(r.amount)}</span> },
  { key: 'status',       header: 'Status',
    render: (r: Contribution) => <Badge status={r.status} dot /> },
];

const monthlyCols = [
  { key: 'month',     header: 'Month' },
  { key: 'collected', header: 'Collected', align: 'right' as const,
    render: (r: MonthlyCollection) => <span className="font-mono font-medium">{formatCurrency(r.collected)}</span> },
  { key: 'pending',   header: 'Pending',   align: 'right' as const,
    render: (r: MonthlyCollection) => <span className="font-mono text-amber-600">{formatCurrency(r.pending)}</span> },
  { key: 'rate',      header: 'Rate',      align: 'right' as const,
    render: (r: MonthlyCollection) => (
      <div className="flex items-center gap-2 justify-end">
        <div className="w-16"><ProgressBar value={r.rate} target={100} height="h-1.5" color={progressColor(r.rate)} /></div>
        <span className="text-xs font-semibold w-8 text-right" style={{ color: progressColor(r.rate) }}>{r.rate}%</span>
      </div>
    ),
  },
];

const agentCols = [
  { key: 'name', header: 'Agent',
    render: (a: Agent) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={a.name} role="agent" size="xs" />
        <span className="font-medium text-[#0F172A]">{a.name}</span>
      </div>
    ),
  },
  { key: 'zone', header: 'Zone',
    render: (a: Agent) => <span className="text-[#475569]">{a.zone}</span> },
  { key: 'todayCollected', header: 'Today\'s Progress',
    render: (a: Agent) => {
      const pct = a.todayTarget > 0 ? Math.min(100, Math.round(a.todayCollected / a.todayTarget * 100)) : 0;
      return (
        <div className="w-36">
          <div className="flex justify-between text-[11px] text-[#94A3B8] mb-1">
            <span>{formatCurrency(a.todayCollected)}</span>
            <span className="font-semibold" style={{ color: progressColor(pct) }}>{pct}%</span>
          </div>
          <ProgressBar value={a.todayCollected} target={a.todayTarget} color={progressColor(pct)} />
        </div>
      );
    },
  },
  { key: 'totalCustomers', header: 'Customers', align: 'right' as const,
    render: (a: Agent) => <span className="font-medium">{a.totalCustomers}</span> },
  { key: 'status', header: 'Status',
    render: (a: Agent) => <Badge status={a.status} dot /> },
];

// ── Tabs ──────────────────────────────────────────────────────────────────────

type Tab = 'monthly' | 'weekly' | 'daily' | 'byAgent';

const TABS: { id: Tab; label: string }[] = [
  { id: 'monthly',  label: 'Monthly'  },
  { id: 'weekly',   label: 'Weekly'   },
  { id: 'daily',    label: 'Daily'    },
  { id: 'byAgent',  label: 'By Agent' },
];

const wk21 = MOCK_CONTRIBUTIONS.filter(c => c.week === 'wk21');
const wk20 = MOCK_CONTRIBUTIONS.filter(c => c.week === 'wk20');
const wk19 = MOCK_CONTRIBUTIONS.filter(c => c.week === 'wk19');

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AdminReports() {
  const [activeTab, setActiveTab] = useState<Tab>('monthly');

  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Collection analytics and performance summaries"
        action={
          <Button variant="secondary" size="sm" icon={<DownloadIcon className="w-4 h-4" />}>
            Export
          </Button>
        }
      />

      {/* Pill tab bar */}
      <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 pb-1 mb-6">
        <div className="flex gap-1 p-1 bg-[#F1F5F9] rounded-xl w-fit min-w-max">
          {TABS.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-150 ${
                activeTab === tab.id
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#94A3B8] hover:text-[#475569]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Monthly tab */}
      {activeTab === 'monthly' && (
        <div className="space-y-5">
          <Card>
            <CardHeader title="Monthly Collections" subtitle="May 2025 and prior months" />
            <BarChart data={MONTHLY_COLLECTIONS} />
          </Card>
          <Card>
            <CardHeader title="Monthly Breakdown" />
            <DataTable<MonthlyCollection>
              columns={monthlyCols}
              data={[...MONTHLY_COLLECTIONS].reverse()}
            />
          </Card>
        </div>
      )}

      {/* Weekly tab */}
      {activeTab === 'weekly' && (
        <div className="space-y-5">
          {[
            { label: 'Week 21 (May 22–26)', data: wk21 },
            { label: 'Week 20 (May 15–19)', data: wk20 },
            { label: 'Week 19 (May 8–12)',  data: wk19 },
          ].map(w => (
            <Card key={w.label}>
              <CardHeader title={w.label} action={<ReportsIcon className="w-4 h-4 text-[#94A3B8]" />} />
              <ContributionSummary contributions={w.data} />
              <DataTable<Contribution> columns={contribCols} data={w.data} emptyMessage="No data" />
            </Card>
          ))}
        </div>
      )}

      {/* Daily tab */}
      {activeTab === 'daily' && (
        <div className="space-y-5">
          {['2025-05-26', '2025-05-25', '2025-05-24', '2025-05-23', '2025-05-22'].map(date => {
            const dayData = MOCK_CONTRIBUTIONS.filter(c => c.date === date);
            if (!dayData.length) return null;
            return (
              <Card key={date}>
                <CardHeader title={formatShortDate(date)} />
                <ContributionSummary contributions={dayData} />
                <DataTable<Contribution> columns={contribCols} data={dayData} />
              </Card>
            );
          })}
        </div>
      )}

      {/* By Agent tab */}
      {activeTab === 'byAgent' && (
        <Card>
          <CardHeader title="Agent Performance" subtitle="Today's collections vs daily targets" />
          <DataTable<Agent>
            columns={agentCols}
            data={MOCK_AGENTS}
          />
        </Card>
      )}
    </>
  );
}
