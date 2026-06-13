'use client';
import { useState }     from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge }        from '@/components/ui/Badge';
import { DataTable }    from '@/components/ui/DataTable';
import { Button }       from '@/components/ui/Button';
import { ChevronLeftIcon, ChevronRightIcon, CheckIcon, ClockIcon, ContributionsIcon, WalletIcon } from '@/components/icons/Icons';
import { CUST_2025, CUST_2024, type Contribution } from '@/lib/data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

const PER_PAGE = 7;

const YEARS: Record<string, Contribution[]> = { '2025': CUST_2025, '2024': CUST_2024 };

const COLS = [
  { key: 'week',   header: 'Week' },
  { key: 'date',   header: 'Date',   render: (r: Contribution) => <span className="text-[#94A3B8]">{formatShortDate(r.date)}</span> },
  { key: 'amount', header: 'Amount', align: 'right' as const,
    render: (r: Contribution) => <span className="font-mono font-medium">{formatCurrency(r.amount)}</span> },
  { key: 'status', header: 'Status', render: (r: Contribution) => <Badge status={r.status} dot /> },
];

export default function CustomerContributions() {
  const [year,         setYear]         = useState('2025');
  const [filterStatus, setFilterStatus] = useState('all');
  const [page,         setPage]         = useState(1);

  const allData = YEARS[year] ?? [];
  const filtered = allData.filter(r =>
    filterStatus === 'all' || r.status === filterStatus
  );
  const lastPage  = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageData  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const paid   = allData.filter(r => r.status === 'paid');
  const missed = allData.filter(r => r.status === 'missed');
  const total  = allData.reduce((s, r) => s + r.amount, 0);

  function switchYear(y: string) { setYear(y); setPage(1); setFilterStatus('all'); }
  function switchFilter(f: string) { setFilterStatus(f); setPage(1); }

  return (
    <>
      <PageHeader title="Contributions" subtitle="Your full payment history" />

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { icon: <ContributionsIcon className="w-4 h-4" />, label: 'Total Records', value: String(allData.length),     color: 'bg-[#EBF2FF] text-[#1A56DB]' },
          { icon: <CheckIcon         className="w-4 h-4" />, label: 'Paid',          value: String(paid.length),        color: 'bg-emerald-50 text-emerald-600' },
          { icon: <ClockIcon         className="w-4 h-4" />, label: 'Missed',        value: String(missed.length),      color: 'bg-red-50 text-red-500' },
          { icon: <WalletIcon        className="w-4 h-4" />, label: 'Total Paid',    value: formatCurrency(total),      color: 'bg-amber-50 text-amber-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-[12px] border border-[#F1F5F9] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-3 sm:p-4">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2.5 ${s.color}`}>{s.icon}</div>
            <p className="text-xs text-[#94A3B8]">{s.label}</p>
            <p className="font-display font-bold text-base sm:text-lg text-[#0F172A] mt-0.5 leading-tight">{s.value}</p>
          </div>
        ))}
      </div>

      <Card>
        {/* Year tab bar */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="flex gap-1 p-1 bg-[#F1F5F9] rounded-xl">
            {Object.keys(YEARS).map(y => (
              <button key={y} type="button" onClick={() => switchYear(y)}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all ${year === y ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#94A3B8] hover:text-[#475569]'}`}>
                {y}
              </button>
            ))}
          </div>
          {/* Status filter pills */}
          <div className="flex gap-1.5">
            {['all', 'paid', 'missed'].map(f => (
              <button key={f} type="button" onClick={() => switchFilter(f)}
                className={`px-3 py-1 text-xs font-medium rounded-full capitalize transition-colors ${
                  filterStatus === f ? 'bg-[#1A56DB] text-white' : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <DataTable<Contribution> columns={COLS} data={pageData} emptyMessage="No contributions match" />

        {/* Pagination */}
        {filtered.length > PER_PAGE && (
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#F1F5F9]">
            <p className="text-xs text-[#94A3B8]">
              {((page - 1) * PER_PAGE) + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex gap-1.5">
              <Button variant="ghost" size="sm" disabled={page === 1}
                icon={<ChevronLeftIcon className="w-4 h-4" />}
                onClick={() => setPage(p => p - 1)}>Prev</Button>
              <Button variant="ghost" size="sm" disabled={page === lastPage}
                onClick={() => setPage(p => p + 1)}>
                Next<ChevronRightIcon className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </Card>
    </>
  );
}
