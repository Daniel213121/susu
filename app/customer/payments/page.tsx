'use client';
import { useState }     from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }       from '@/components/ui/Button';
import { Badge }        from '@/components/ui/Badge';
import { Modal }        from '@/components/ui/Modal';
import { DataTable }    from '@/components/ui/DataTable';
import { CalendarIcon, WalletIcon, CheckIcon, PaymentsIcon } from '@/components/icons/Icons';
import { MOCK_CUSTOMERS, CUST_PAYOUTS, type CustomerPayout } from '@/lib/data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

const CUSTOMER = MOCK_CUSTOMERS[0];

const nextPayout   = CUST_PAYOUTS.find(p => p.status === 'scheduled');
const completed    = CUST_PAYOUTS.filter(p => p.status === 'completed');
const totalReceived = completed.reduce((s, p) => s + p.amount, 0);

const historyCols = [
  { key: 'id', header: 'Ref',
    render: (p: CustomerPayout) => <span className="font-mono text-xs text-[#94A3B8]">{p.id}</span> },
  { key: 'scheduledDate', header: 'Scheduled',
    render: (p: CustomerPayout) => <span className="text-[#94A3B8]">{formatShortDate(p.scheduledDate)}</span> },
  { key: 'paidDate', header: 'Paid On',
    render: (p: CustomerPayout) => p.paidDate ? <span className="text-[#94A3B8]">{formatShortDate(p.paidDate)}</span> : <span className="text-[#CBD5E1]">—</span> },
  { key: 'amount', header: 'Amount', align: 'right' as const,
    render: (p: CustomerPayout) => <span className="font-mono font-medium">{formatCurrency(p.amount)}</span> },
  { key: 'method', header: 'Method',
    render: (p: CustomerPayout) => <span className="text-[#475569] text-xs">{p.method}</span> },
  { key: 'status', header: 'Status',
    render: (p: CustomerPayout) => <Badge status={p.status} dot /> },
];

// ── Request Payout modal ──────────────────────────────────────────────────────

function RequestPayoutModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [amount,     setAmount]     = useState(CUSTOMER.monthlyAmount);
  const [method,     setMethod]     = useState('Mobile Money');
  const [submitting, setSubmitting] = useState(false);
  const [submitted,  setSubmitted]  = useState(false);
  const max = CUSTOMER.balance;

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1400);
  }

  const isDone = submitting || submitted;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Request Payout" size="sm"
      footer={submitted ? (
        <Button className="w-full" onClick={onClose}>Done</Button>
      ) : submitting ? null : (
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="request-payout-form">Request Payout</Button>
        </>
      )}>

      {/* ── Processing animation ── */}
      {submitting && (
        <div className="text-center py-10">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-[#EBF2FF]" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#1A56DB] animate-spin" />
            <div className="absolute inset-2 rounded-full bg-[#EBF2FF] flex items-center justify-center">
              <WalletIcon className="w-6 h-6 text-[#1A56DB]" />
            </div>
          </div>
          <p className="font-display font-bold text-lg text-[#0F172A]">Processing…</p>
          <p className="text-sm text-[#94A3B8] mt-1">Submitting your payout request.</p>
        </div>
      )}

      {/* ── Success animation ── */}
      {submitted && (
        <div className="text-center py-8">
          <div className="animate-scale-in relative w-24 h-24 mx-auto mb-5">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-emerald-100 opacity-60" />
            {/* Middle ring */}
            <div className="absolute inset-2 rounded-full bg-emerald-50 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg">
                <CheckIcon className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
          <p className="font-display font-bold text-xl text-[#0F172A]">Request Submitted!</p>
          <p className="text-sm text-[#94A3B8] mt-1 mb-5">
            Your payout request has been sent for review.
          </p>
          <div className="bg-[#F8FAFC] rounded-xl p-4 grid grid-cols-2 gap-3 text-left max-w-xs mx-auto">
            <div>
              <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider">Amount</p>
              <p className="font-display font-bold text-sm text-[#0F172A] mt-0.5">{formatCurrency(amount)}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider">Method</p>
              <p className="font-display font-bold text-sm text-[#0F172A] mt-0.5">{method}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Form ── */}
      {!isDone && (
        <form id="request-payout-form" onSubmit={handleSubmit} className="space-y-5">
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-[#334155]">Amount</p>
              <p className="font-display font-bold text-[#1A56DB]">{formatCurrency(amount)}</p>
            </div>
            <input type="range" min={CUSTOMER.monthlyAmount} max={max} step={50}
              value={amount} onChange={e => setAmount(Number(e.target.value))}
              className="w-full accent-[#1A56DB] h-1.5 rounded-full" />
            <div className="flex justify-between text-xs text-[#94A3B8] mt-1">
              <span>{formatCurrency(CUSTOMER.monthlyAmount)}</span>
              <span>{formatCurrency(max)}</span>
            </div>
          </div>
          <div className="bg-[#EBF2FF] rounded-xl p-4 grid grid-cols-2 gap-3">
            <div className="text-center">
              <p className="text-[10px] text-[#1A56DB]/70 uppercase tracking-wider">Requested</p>
              <p className="font-display font-bold text-[#1A56DB]">{formatCurrency(amount)}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-[#1A56DB]/70 uppercase tracking-wider">Remaining</p>
              <p className="font-display font-bold text-[#1A56DB]">{formatCurrency(max - amount)}</p>
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-[#334155]">Payout Method</p>
            <div className="flex gap-2">
              {['Mobile Money', 'Cash'].map(m => (
                <button key={m} type="button" onPointerDown={e => e.preventDefault()}
                  onClick={() => setMethod(m)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${method === m ? 'border-[#1A56DB] bg-[#EBF2FF] text-[#1A56DB]' : 'border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1]'}`}>
                  {m}
                </button>
              ))}
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CustomerPayments() {
  const [showRequest, setShowRequest] = useState(false);

  return (
    <>
      <PageHeader title="My Payouts" subtitle="Scheduled and completed payouts"
        action={<Button icon={<PaymentsIcon className="w-4 h-4" />} onClick={() => setShowRequest(true)}>Request Payout</Button>}
      />

      {/* Hero: next payout */}
      {nextPayout && (
        <div className="relative bg-gradient-to-br from-[#1239A5] via-[#1A56DB] to-[#0EA5E9] rounded-[16px] p-5 sm:p-6 mb-6 overflow-hidden text-white">
          <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5" />
          <div className="relative">
            <p className="text-white/60 text-xs sm:text-sm">Next Payout</p>
            <p className="font-display font-bold text-3xl sm:text-4xl text-white mt-1">{formatCurrency(nextPayout.amount)}</p>
            <div className="flex items-center gap-2 mt-2">
              <CalendarIcon className="w-4 h-4 text-white/60" />
              <p className="text-white/80 text-sm">{formatShortDate(nextPayout.scheduledDate)}</p>
              <Badge status="scheduled" className="ml-1" />
            </div>
            <p className="text-white/50 text-xs mt-2">Method: {nextPayout.method}</p>
          </div>
        </div>
      )}

      {/* 4 mini stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { icon: <WalletIcon   className="w-4 h-4" />, label: 'Next Payout',     value: nextPayout ? formatCurrency(nextPayout.amount) : '—',     color: 'bg-[#EBF2FF] text-[#1A56DB]' },
          { icon: <CalendarIcon className="w-4 h-4" />, label: 'Payout Date',     value: nextPayout ? formatShortDate(nextPayout.scheduledDate) : '—', color: 'bg-amber-50 text-amber-600' },
          { icon: <CheckIcon    className="w-4 h-4" />, label: 'Total Received',  value: formatCurrency(totalReceived),                              color: 'bg-emerald-50 text-emerald-600' },
          { icon: <PaymentsIcon className="w-4 h-4" />, label: 'Payouts Received',value: String(completed.length),                                   color: 'bg-purple-50 text-purple-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-[12px] border border-[#F1F5F9] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-3 sm:p-4">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2.5 ${s.color}`}>{s.icon}</div>
            <p className="text-xs text-[#94A3B8]">{s.label}</p>
            <p className="font-display font-bold text-sm sm:text-base text-[#0F172A] mt-0.5 leading-tight">{s.value}</p>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader title="Payout History" subtitle={`${CUST_PAYOUTS.length} records`} />
        <DataTable<CustomerPayout> columns={historyCols} data={CUST_PAYOUTS} />
      </Card>

      <RequestPayoutModal isOpen={showRequest} onClose={() => setShowRequest(false)} />
    </>
  );
}
