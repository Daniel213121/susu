'use client';
import { useState }    from 'react';
import { PageHeader }  from '@/components/ui/PageHeader';
import { Card }        from '@/components/ui/Card';
import { StatCard }    from '@/components/ui/StatCard';
import { Badge }       from '@/components/ui/Badge';
import { DataTable }   from '@/components/ui/DataTable';
import { SearchBar }   from '@/components/ui/SearchBar';
import { Select }      from '@/components/ui/Select';
import {
  ContributionsIcon, CheckIcon, ClockIcon, WalletIcon,
} from '@/components/icons/Icons';
import { MOCK_AGENTS, MOCK_CONTRIBUTIONS, type Contribution } from '@/lib/data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

const AGENT_CONTRIBS = MOCK_CONTRIBUTIONS.filter(c => c.agentId === 'A1');

const STATUS_OPTIONS = [
  { value: 'all',     label: 'All Statuses' },
  { value: 'paid',    label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'missed',  label: 'Missed' },
];

const columns = [
  { key: 'customerName', header: 'Customer',
    render: (r: Contribution) => <span className="font-medium text-[#0F172A]">{r.customerName}</span> },
  { key: 'amount', header: 'Amount', align: 'right' as const,
    render: (r: Contribution) => <span className="font-mono font-medium">{formatCurrency(r.amount)}</span> },
  { key: 'week',   header: 'Week' },
  { key: 'date',   header: 'Date',
    render: (r: Contribution) => <span className="text-[#94A3B8]">{formatShortDate(r.date)}</span> },
  { key: 'status', header: 'Status',
    render: (r: Contribution) => <Badge status={r.status} dot /> },
  { key: 'note',   header: 'Notes',
    render: (r: Contribution) => <span className="text-xs text-[#94A3B8]">{r.note || '—'}</span> },
];

export default function AgentHistory() {
  const [search,       setSearch]       = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = AGENT_CONTRIBS.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = !q || c.customerName.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const paid    = AGENT_CONTRIBS.filter(c => c.status === 'paid');
  const pending = AGENT_CONTRIBS.filter(c => c.status === 'pending' || c.status === 'overdue' || c.status === 'missed');
  const total   = AGENT_CONTRIBS.reduce((s, c) => s + c.amount, 0);

  return (
    <>
      <PageHeader title="Collection History" subtitle="All contributions recorded by you" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard variant="primary" icon={<ContributionsIcon className="w-5 h-5" />}
          label="Recorded" value={`${AGENT_CONTRIBS.length} records`} />
        <StatCard icon={<CheckIcon   className="w-5 h-5" />}
          label="Paid"     value={String(paid.length)}
          trend={formatCurrency(paid.reduce((s, c) => s + c.amount, 0))} trendDir="up" />
        <StatCard icon={<ClockIcon   className="w-5 h-5" />}
          label="Pending / Issues" value={String(pending.length)} trendDir="down" />
        <StatCard icon={<WalletIcon  className="w-5 h-5" />}
          label="Total Amount" value={formatCurrency(total)} />
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by customer…" className="flex-1" />
          <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} options={STATUS_OPTIONS} className="sm:w-44" />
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
