'use client';
import { useState, useMemo } from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { StatCard }     from '@/components/ui/StatCard';
import { Button }       from '@/components/ui/Button';
import { Badge }        from '@/components/ui/Badge';
import { Avatar }       from '@/components/ui/Avatar';
import { Modal }        from '@/components/ui/Modal';
import { DataTable }    from '@/components/ui/DataTable';
import { Select }       from '@/components/ui/Select';
import { Input }        from '@/components/ui/Input';
import { RingProgress } from '@/components/ui/RingProgress';
import {
  PlusIcon, CheckIcon, CloseIcon, LoansIcon,
  ClockIcon, DangerIcon, WalletIcon, CalendarIcon,
} from '@/components/icons/Icons';
import { LOANS, LOAN_STATS, MOCK_CUSTOMERS, type Loan } from '@/lib/data';
import { formatCurrency, formatShortDate, progressColor, addMonths } from '@/lib/utils';

// ── Repayment schedule helper ─────────────────────────────────────────────────

function buildSchedule(loan: Loan) {
  return Array.from({ length: loan.term }, (_, i) => {
    const n      = i + 1;
    const due    = addMonths(loan.issueDate, n);
    const isPaid = n <= loan.paidInstallments;
    const isOvd  = !isPaid && loan.status === 'overdue' && n === loan.paidInstallments + 1;
    return { n, due, amount: loan.monthlyPayment, status: isPaid ? 'paid' : isOvd ? 'overdue' : 'pending' };
  });
}

// ── Loan Detail modal ─────────────────────────────────────────────────────────

const schedCols = [
  { key: 'n',      header: '#',        render: (r: ReturnType<typeof buildSchedule>[0]) => `#${r.n}` },
  { key: 'due',    header: 'Due Date', render: (r: ReturnType<typeof buildSchedule>[0]) => <span className="text-[#94A3B8]">{formatShortDate(r.due)}</span> },
  { key: 'amount', header: 'Amount',   align: 'right' as const, render: (r: ReturnType<typeof buildSchedule>[0]) => <span className="font-mono">{formatCurrency(r.amount)}</span> },
  { key: 'status', header: 'Status',   render: (r: ReturnType<typeof buildSchedule>[0]) => <Badge status={r.status} dot /> },
];

function LoanDetailModal({ loan, onClose }: { loan: Loan | null; onClose: () => void }) {
  if (!loan) return null;
  const pct      = loan.totalRepayable > 0 ? Math.min(100, Math.round(loan.amountRepaid / loan.totalRepayable * 100)) : 0;
  const schedule = buildSchedule(loan);
  const color    = progressColor(pct);

  return (
    <Modal isOpen={!!loan} onClose={onClose} title="Loan Details" size="lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center gap-5 pb-5 mb-5 border-b border-[#F1F5F9]">
        <Avatar name={loan.customerName} role="customer" size="lg" />
        <div className="flex-1 text-center sm:text-left">
          <h3 className="font-display font-bold text-lg text-[#0F172A]">{loan.customerName}</h3>
          <p className="text-sm text-[#94A3B8]">{loan.id} · {loan.purpose}</p>
          <div className="mt-2"><Badge status={loan.status} dot /></div>
        </div>
        {/* Ring */}
        <div className="flex-shrink-0 flex flex-col items-center gap-1">
          <RingProgress
            pct={pct} size={96} stroke={8}
            trackColor="#F1F5F9" barColor={color}
            label={<span className="font-display font-bold text-base" style={{ color }}>{pct}%</span>}
          />
          <p className="text-[11px] text-[#94A3B8]">Repaid</p>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Principal',   value: formatCurrency(loan.principal) },
          { label: 'Rate',        value: `${loan.rate}%` },
          { label: 'Term',        value: `${loan.term} months` },
          { label: 'Monthly',     value: formatCurrency(loan.monthlyPayment) },
          { label: 'Total Due',   value: formatCurrency(loan.totalRepayable) },
          { label: 'Repaid',      value: formatCurrency(loan.amountRepaid) },
          { label: 'Balance',     value: formatCurrency(loan.balance) },
          { label: 'Issue Date',  value: formatShortDate(loan.issueDate) },
        ].map(s => (
          <div key={s.label} className="bg-[#F8FAFC] rounded-xl p-3 text-center">
            <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider">{s.label}</p>
            <p className="font-display font-bold text-sm text-[#0F172A] mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Schedule */}
      <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
        Repayment Schedule
      </p>
      <div className="border border-[#F1F5F9] rounded-xl overflow-hidden">
        <DataTable columns={schedCols} data={schedule} emptyMessage="No schedule available" />
      </div>
    </Modal>
  );
}

// ── New Loan modal ────────────────────────────────────────────────────────────

const TERM_OPTIONS = [
  { value: '3', label: '3 months' },
  { value: '4', label: '4 months' },
  { value: '6', label: '6 months' },
];
const RATE = 10;

function NewLoanModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [customerId, setCustomerId] = useState(MOCK_CUSTOMERS[0].id);
  const [principal,  setPrincipal]  = useState('');
  const [term,       setTerm]       = useState('6');
  const [purpose,    setPurpose]    = useState('');

  const p        = Number(principal) || 0;
  const t        = Number(term);
  const total    = Math.round(p * (1 + RATE / 100) * 100) / 100;
  const monthly  = t > 0 && p > 0 ? Math.round((total / t) * 100) / 100 : 0;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen} onClose={onClose} title="New Loan Application" size="md"
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit" form="new-loan-form">Submit</Button></>}
    >
      <form id="new-loan-form" onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Customer"
          value={customerId}
          onChange={e => setCustomerId(e.target.value)}
          options={MOCK_CUSTOMERS.map(c => ({ value: c.id, label: c.name }))}
        />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Principal (GH₵)" type="number" value={principal} onChange={e => setPrincipal(e.target.value)} placeholder="2000" icon={<WalletIcon className="w-4 h-4" />} required />
          <Select label="Term" value={term} onChange={e => setTerm(e.target.value)} options={TERM_OPTIONS} />
        </div>
        <Input label="Purpose" value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="e.g. Business expansion" required />
        {/* Computed summary */}
        {p > 0 && (
          <div className="bg-[#EBF2FF] rounded-xl p-4 grid grid-cols-3 gap-3">
            {[
              { label: 'Rate',      value: `${RATE}%` },
              { label: 'Monthly',   value: formatCurrency(monthly) },
              { label: 'Total Due', value: formatCurrency(total) },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-[10px] text-[#1A56DB]/70 uppercase tracking-wider">{s.label}</p>
                <p className="font-display font-bold text-sm text-[#1A56DB] mt-0.5">{s.value}</p>
              </div>
            ))}
          </div>
        )}
      </form>
    </Modal>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function AdminLoans() {
  const [loans,    setLoans]    = useState<Loan[]>(LOANS);
  const [showNew,  setShowNew]  = useState(false);
  const [selected, setSelected] = useState<Loan | null>(null);

  function approveLoan(id: string) {
    setLoans(prev => prev.map(l => l.id === id ? { ...l, status: 'active' as const } : l));
  }
  function rejectLoan(id: string) {
    setLoans(prev => prev.filter(l => l.id !== id));
  }

  const columns = useMemo(() => [
    {
      key: 'customerName', header: 'Customer',
      render: (l: Loan) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={l.customerName} role="customer" size="xs" />
          <div>
            <p className="font-medium text-[#0F172A]">{l.customerName}</p>
            <p className="text-[11px] text-[#94A3B8]">{l.purpose}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'principal', header: 'Principal', align: 'right' as const,
      render: (l: Loan) => <span className="font-mono font-medium">{formatCurrency(l.principal)}</span>,
    },
    {
      key: 'term', header: 'Term',
      render: (l: Loan) => <span className="text-[#475569]">{l.term} mo · {l.rate}%</span>,
    },
    {
      key: 'monthlyPayment', header: 'Monthly', align: 'right' as const,
      render: (l: Loan) => <span className="font-mono">{formatCurrency(l.monthlyPayment)}</span>,
    },
    {
      key: 'balance', header: 'Balance', align: 'right' as const,
      render: (l: Loan) => <span className="font-mono font-medium">{formatCurrency(l.balance)}</span>,
    },
    {
      key: 'status', header: 'Status',
      render: (l: Loan) => <Badge status={l.status} dot />,
    },
    {
      key: 'actions', header: '',
      render: (l: Loan) => {
        if (l.status !== 'pending') return null;
        return (
          <div className="flex items-center gap-2">
            <Button variant="success" size="sm" icon={<CheckIcon className="w-3.5 h-3.5" />}
              onClick={e => { e.stopPropagation(); approveLoan(l.id); }}>
              Approve
            </Button>
            <button type="button" onClick={e => { e.stopPropagation(); rejectLoan(l.id); }}
              className="text-[#94A3B8] hover:text-[#EF4444] transition-colors p-1">
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ], []);

  return (
    <>
      <PageHeader
        title="Loans"
        subtitle="Manage and track all customer loan applications"
        action={<Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowNew(true)}>New Loan</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard variant="primary" icon={<LoansIcon className="w-5 h-5" />}
          label="Active Loans"     value={String(LOAN_STATS.activeCount)}
          trend={`${formatCurrency(LOAN_STATS.outstanding)} outstanding`} trendDir="neutral" />
        <StatCard icon={<ClockIcon   className="w-5 h-5" />}
          label="Pending Approval" value={String(LOAN_STATS.pendingCount)}
          trend="Awaiting review" trendDir="neutral" />
        <StatCard icon={<DangerIcon  className="w-5 h-5" />}
          label="Overdue"          value={String(LOAN_STATS.overdueCount)}
          trend={formatCurrency(LOAN_STATS.overdueAmount)} trendDir="down" />
        <StatCard icon={<WalletIcon  className="w-5 h-5" />}
          label="Disbursed (2025)" value={formatCurrency(LOAN_STATS.disbursed)}
          trend="This year" trendDir="neutral" />
      </div>

      <Card>
        <DataTable<Loan>
          columns={columns}
          data={loans}
          onRowClick={l => setSelected(l)}
          emptyMessage="No loans found"
        />
      </Card>

      <NewLoanModal    isOpen={showNew}   onClose={() => setShowNew(false)} />
      <LoanDetailModal loan={selected}    onClose={() => setSelected(null)} />
    </>
  );
}
