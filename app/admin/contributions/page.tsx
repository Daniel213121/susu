'use client';
import { useState } from 'react';
import { PageHeader }  from '@/components/ui/PageHeader';
import { Card }        from '@/components/ui/Card';
import { StatCard }    from '@/components/ui/StatCard';
import { Badge }       from '@/components/ui/Badge';
import { DataTable }   from '@/components/ui/DataTable';
import { SearchBar }   from '@/components/ui/SearchBar';
import { Select }      from '@/components/ui/Select';
import { Button }      from '@/components/ui/Button';
import { DownloadIcon, ContributionsIcon, CheckIcon, ClockIcon, DangerIcon } from '@/components/icons/Icons';
import { MOCK_CONTRIBUTIONS, type Contribution } from '@/lib/data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

// ── Summary helpers ───────────────────────────────────────────────────────────

function summarise(contributions: Contribution[]) {
  const total   = contributions.length;
  const paid    = contributions.filter(c => c.status === 'paid');
  const pending = contributions.filter(c => c.status === 'pending');
  const bad     = contributions.filter(c => c.status === 'overdue' || c.status === 'missed');
  const sum     = (arr: Contribution[]) => arr.reduce((acc, c) => acc + c.amount, 0);
  return { total, paid, pending, bad, totalAmount: sum(contributions), paidAmount: sum(paid), pendingAmount: sum(pending), badAmount: sum(bad) };
}

// ── Table columns ─────────────────────────────────────────────────────────────

const columns = [
  {
    key: 'customerName', header: 'Customer',
    render: (r: Contribution) => <span className="font-medium text-[#0F172A]">{r.customerName}</span>,
  },
  {
    key: 'agentName', header: 'Agent',
    render: (r: Contribution) => <span className="text-[#475569]">{r.agentName}</span>,
  },
  { key: 'week', header: 'Week' },
  {
    key: 'date', header: 'Date',
    render: (r: Contribution) => <span className="text-[#94A3B8]">{formatShortDate(r.date)}</span>,
  },
  {
    key: 'amount', header: 'Amount', align: 'right' as const,
    render: (r: Contribution) => <span className="font-mono font-medium">{formatCurrency(r.amount)}</span>,
  },
  {
    key: 'status', header: 'Status',
    render: (r: Contribution) => <Badge status={r.status} dot />,
  },
  {
    key: 'note', header: 'Note',
    render: (r: Contribution) => (
      <span className="text-xs text-[#94A3B8] max-w-[160px] truncate block">{r.note || '—'}</span>
    ),
  },
];

const STATUS_OPTIONS = [
  { value: 'all',     label: 'All Statuses' },
  { value: 'paid',    label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'missed',  label: 'Missed' },
];

const WEEK_OPTIONS = [
  { value: 'all', label: 'All Weeks' },
  ...['wk21', 'wk20', 'wk19'].map(w => ({ value: w, label: w.toUpperCase() })),
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AdminContributions() {
  const [search,       setSearch]       = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterWeek,   setFilterWeek]   = useState('all');

  const filtered = MOCK_CONTRIBUTIONS.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      c.customerName.toLowerCase().includes(q) ||
      c.agentName.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    const matchWeek   = filterWeek   === 'all' || c.week === filterWeek;
    return matchSearch && matchStatus && matchWeek;
  });

  const s = summarise(MOCK_CONTRIBUTIONS);

  return (
    <>
      <PageHeader
        title="Contributions"
        subtitle="All collection records across agents"
        action={
          <Button variant="secondary" size="sm" icon={<DownloadIcon className="w-4 h-4" />}>
            Export
          </Button>
        }
      />

      {/* 4 summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          variant="primary"
          icon={<ContributionsIcon className="w-5 h-5" />}
          label="Total Contributions"
          value={`${s.total} records`}
          trend={formatCurrency(s.totalAmount)}
          trendDir="neutral"
        />
        <StatCard
          icon={<CheckIcon className="w-5 h-5" />}
          label="Paid"
          value={`${s.paid.length} records`}
          trend={formatCurrency(s.paidAmount)}
          trendDir="up"
        />
        <StatCard
          icon={<ClockIcon className="w-5 h-5" />}
          label="Pending"
          value={`${s.pending.length} records`}
          trend={formatCurrency(s.pendingAmount)}
          trendDir="neutral"
        />
        <StatCard
          icon={<DangerIcon className="w-5 h-5" />}
          label="Overdue / Missed"
          value={`${s.bad.length} records`}
          trend={formatCurrency(s.badAmount)}
          trendDir="down"
        />
      </div>

      {/* Table */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by customer or agent…"
            className="flex-1"
          />
          <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} options={STATUS_OPTIONS} className="sm:w-40" />
          <Select value={filterWeek}   onChange={e => setFilterWeek(e.target.value)}   options={WEEK_OPTIONS}   className="sm:w-36" />
        </div>

        <DataTable<Contribution>
          columns={columns}
          data={filtered}
          emptyMessage="No contributions match your filters"
        />
      </Card>
    </>
  );
}
