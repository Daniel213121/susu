'use client';
import { useState }     from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }       from '@/components/ui/Button';
import { Badge }        from '@/components/ui/Badge';
import { Modal }        from '@/components/ui/Modal';
import { Select }       from '@/components/ui/Select';
import { Input }        from '@/components/ui/Input';
import { DataTable }    from '@/components/ui/DataTable';
import { EmptyState }   from '@/components/ui/EmptyState';
import { RingProgress } from '@/components/ui/RingProgress';
import { LoansIcon, CalendarIcon, WalletIcon, CheckIcon, ClockIcon } from '@/components/icons/Icons';
import { LOANS, MOCK_CUSTOMERS, type Loan } from '@/lib/data';
import { formatCurrency, formatShortDate, progressColor, addMonths } from '@/lib/utils';

const CUSTOMER   = MOCK_CUSTOMERS[0];
const CUST_LOANS = LOANS.filter(l => l.customerId === 'C1');
const activeLoan = CUST_LOANS.find(l => l.status === 'active' || l.status === 'overdue');
const repaidLoans = CUST_LOANS.filter(l => l.status === 'repaid');
const eligibility = Math.floor(CUSTOMER.balance * 3 / 100) * 100;

function buildSchedule(loan: Loan) {
  return Array.from({ length: loan.term }, (_, i) => {
    const n   = i + 1;
    const due = addMonths(loan.issueDate, n);
    const paid = n <= loan.paidInstallments;
    const ovd  = !paid && loan.status === 'overdue' && n === loan.paidInstallments + 1;
    return { n, due, amount: loan.monthlyPayment, status: paid ? 'paid' : ovd ? 'overdue' : 'pending' };
  });
}

type ScheduleRow = ReturnType<typeof buildSchedule>[0];
const schedCols = [
  { key: 'n',      header: '#',      render: (r: ScheduleRow) => `#${r.n}` },
  { key: 'due',    header: 'Due',    render: (r: ScheduleRow) => <span className="text-[#94A3B8]">{formatShortDate(r.due)}</span> },
  { key: 'amount', header: 'Amount', align: 'right' as const, render: (r: ScheduleRow) => <span className="font-mono">{formatCurrency(r.amount)}</span> },
  { key: 'status', header: 'Status', render: (r: ScheduleRow) => <Badge status={r.status} dot /> },
];

// ── Apply Loan modal ──────────────────────────────────────────────────────────

const TERM_OPTIONS = [
  { value: '3', label: '3 months' },
  { value: '4', label: '4 months' },
  { value: '6', label: '6 months' },
];
const RATE = 10;

function ApplyLoanModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [amount,    setAmount]    = useState(Math.min(2000, eligibility));
  const [term,      setTerm]      = useState('6');
  const [purpose,   setPurpose]   = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t       = Number(term);
  const total   = Math.round(amount * (1 + RATE / 100) * 100) / 100;
  const monthly = t > 0 ? Math.round((total / t) * 100) / 100 : 0;

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Apply for Loan" size="sm"
      footer={submitted ? (
        <Button onClick={onClose}>Done</Button>
      ) : (
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="apply-loan-form">Submit Application</Button>
        </>
      )}>
      {submitted ? (
        <div className="text-center py-6">
          <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3">
            <CheckIcon className="w-7 h-7 text-emerald-600" />
          </div>
          <p className="font-display font-bold text-lg text-[#0F172A]">Application Submitted!</p>
          <p className="text-sm text-[#94A3B8] mt-1">Your loan request of {formatCurrency(amount)} is under review.</p>
        </div>
      ) : (
        <form id="apply-loan-form" onSubmit={handleSubmit} className="space-y-5">
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-[#334155]">Loan Amount</p>
              <p className="font-display font-bold text-[#1A56DB]">{formatCurrency(amount)}</p>
            </div>
            <input type="range" min={200} max={eligibility} step={100}
              value={amount} onChange={e => setAmount(Number(e.target.value))}
              className="w-full accent-[#1A56DB] h-1.5 rounded-full" />
            <div className="flex justify-between text-xs text-[#94A3B8] mt-1">
              <span>GH₵ 200</span>
              <span>Max: {formatCurrency(eligibility)}</span>
            </div>
          </div>
          <Select label="Repayment Term" value={term} onChange={e => setTerm(e.target.value)} options={TERM_OPTIONS} />
          <Input label="Purpose" value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="e.g. School fees" required />
          {amount > 0 && (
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
      )}
    </Modal>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CustomerLoans() {
  const [showApply, setShowApply] = useState(false);

  const repaidPct = activeLoan
    ? Math.min(100, Math.round(activeLoan.amountRepaid / activeLoan.totalRepayable * 100))
    : 0;
  const color = progressColor(repaidPct);
  const schedule = activeLoan ? buildSchedule(activeLoan) : [];

  return (
    <>
      <PageHeader title="My Loans" subtitle="Loan account overview"
        action={!activeLoan && (
          <Button icon={<LoansIcon className="w-4 h-4" />} onClick={() => setShowApply(true)}>Apply for Loan</Button>
        )}
      />

      {/* Active loan hero OR empty state */}
      {activeLoan ? (
        <div className="relative bg-gradient-to-br from-[#1239A5] via-[#1A56DB] to-[#0EA5E9] rounded-[16px] p-5 sm:p-6 mb-6 overflow-hidden text-white">
          <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-white/60 text-xs sm:text-sm">Active Loan</p>
              <p className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">{formatCurrency(activeLoan.balance)}</p>
              <p className="text-white/70 text-xs sm:text-sm mt-1">remaining of {formatCurrency(activeLoan.totalRepayable)}</p>
              <Badge status={activeLoan.status} className="mt-2" />
            </div>
            <RingProgress pct={repaidPct} size={88} stroke={8}
              trackColor="#FFFFFF20" barColor="#FFFFFF"
              label={<div className="text-center"><p className="font-display font-bold text-lg text-white">{repaidPct}%</p><p className="text-white/60 text-[9px]">repaid</p></div>}
            />
          </div>
          <div className="relative mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2">
            {[
              { label: 'Monthly', value: formatCurrency(activeLoan.monthlyPayment) },
              { label: 'Paid',    value: `${activeLoan.paidInstallments}/${activeLoan.term}` },
              { label: 'Due',     value: activeLoan.dueDate ? formatShortDate(activeLoan.dueDate) : '—' },
            ].map(s => (
              <div key={s.label}>
                <p className="text-white/60 text-[10px] sm:text-xs">{s.label}</p>
                <p className="font-display font-bold text-sm text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Card className="mb-6">
          <EmptyState icon={<LoansIcon className="w-7 h-7" />} title="No active loan"
            message={`You are eligible to borrow up to ${formatCurrency(eligibility)} based on your balance.`} />
          <div className="text-center mt-2">
            <Button icon={<LoansIcon className="w-4 h-4" />} onClick={() => setShowApply(true)}>Apply for Loan</Button>
          </div>
        </Card>
      )}

      {/* 4 mini stat cards */}
      {activeLoan && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { icon: <WalletIcon   className="w-4 h-4" />, label: 'Loan Amount',    value: formatCurrency(activeLoan.principal), color: 'bg-[#EBF2FF] text-[#1A56DB]' },
            { icon: <ClockIcon    className="w-4 h-4" />, label: 'Monthly Payment', value: formatCurrency(activeLoan.monthlyPayment), color: 'bg-amber-50 text-amber-600' },
            { icon: <LoansIcon    className="w-4 h-4" />, label: 'Balance Left',    value: formatCurrency(activeLoan.balance),   color: 'bg-red-50 text-red-500' },
            { icon: <CheckIcon    className="w-4 h-4" />, label: 'Amount Repaid',   value: formatCurrency(activeLoan.amountRepaid), color: 'bg-emerald-50 text-emerald-600' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-[12px] border border-[#F1F5F9] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-3 sm:p-4">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2.5 ${s.color}`}>{s.icon}</div>
              <p className="text-xs text-[#94A3B8]">{s.label}</p>
              <p className="font-display font-bold text-sm sm:text-base text-[#0F172A] mt-0.5 leading-tight">{s.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Repayment schedule */}
      {activeLoan && (
        <Card className="mb-5">
          <CardHeader title="Repayment Schedule" subtitle={`${activeLoan.purpose}`} />
          <DataTable columns={schedCols} data={schedule} />
        </Card>
      )}

      {/* Loan history */}
      {repaidLoans.length > 0 && (
        <Card>
          <CardHeader title="Loan History" subtitle={`${repaidLoans.length} completed loan${repaidLoans.length !== 1 ? 's' : ''}`} />
          <div className="divide-y divide-[#F1F5F9]">
            {repaidLoans.map(l => (
              <div key={l.id} className="flex items-center gap-4 py-3.5 first:pt-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0F172A]">{l.purpose}</p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {formatCurrency(l.principal)} · {l.term} months · Repaid {l.dueDate ? formatShortDate(l.dueDate) : ''}
                  </p>
                </div>
                <Badge status="repaid" />
              </div>
            ))}
          </div>
        </Card>
      )}

      <ApplyLoanModal isOpen={showApply} onClose={() => setShowApply(false)} />
    </>
  );
}
