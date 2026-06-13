'use client';
import { useState } from 'react';
import { PageHeader }  from '@/components/ui/PageHeader';
import { Card }        from '@/components/ui/Card';
import { Button }      from '@/components/ui/Button';
import { Badge }       from '@/components/ui/Badge';
import { Modal }       from '@/components/ui/Modal';
import { DataTable }   from '@/components/ui/DataTable';
import { Input }       from '@/components/ui/Input';
import { Select }      from '@/components/ui/Select';
import { PlusIcon, CloseIcon, CheckIcon, CalendarIcon, WalletIcon } from '@/components/icons/Icons';
import { MOCK_PAYOUTS, MOCK_CUSTOMERS, type Payout } from '@/lib/data';
import { formatCurrency, formatShortDate, customerById } from '@/lib/utils';

// ── Summary card component ────────────────────────────────────────────────────

function SummaryCard({
  label, value, sub, variant = 'neutral',
}: { label: string; value: string; sub: string; variant?: 'blue' | 'green' | 'neutral' }) {
  const styles = {
    blue:    'bg-gradient-to-br from-[#1A56DB] to-[#0EA5E9] text-white',
    green:   'bg-gradient-to-br from-[#10B981] to-[#059669] text-white',
    neutral: 'bg-white border border-[#F1F5F9] text-[#0F172A]',
  };
  const subStyle = variant === 'neutral' ? 'text-[#94A3B8]' : 'text-white/70';
  const valStyle = variant === 'neutral' ? 'text-[#0F172A]' : 'text-white';
  const lblStyle = variant === 'neutral' ? 'text-[#475569]' : 'text-white/80';
  return (
    <div className={`rounded-[12px] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] ${styles[variant]}`}>
      <p className={`text-sm font-medium ${lblStyle}`}>{label}</p>
      <p className={`font-display font-bold text-2xl mt-1 ${valStyle}`}>{value}</p>
      <p className={`text-xs mt-1 ${subStyle}`}>{sub}</p>
    </div>
  );
}

// ── Schedule Payout modal ─────────────────────────────────────────────────────

function SchedulePayoutModal({
  isOpen, onClose, onSchedule,
}: { isOpen: boolean; onClose: () => void; onSchedule: (p: Payout) => void }) {
  const [customerId, setCustomerId] = useState(MOCK_CUSTOMERS[0].id);
  const [amount,     setAmount]     = useState('');
  const [date,       setDate]       = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const customer = customerById(customerId);
    onSchedule({
      id:            `P${Date.now()}`,
      customerId,
      customerName:  customer?.name ?? '',
      amount:        Number(amount),
      scheduledDate: date,
      status:        'scheduled',
    });
    setAmount(''); setDate('');
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Schedule Payout"
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="schedule-payout-form">Schedule</Button>
        </>
      }
    >
      <form id="schedule-payout-form" onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Customer"
          value={customerId}
          onChange={e => setCustomerId(e.target.value)}
          options={MOCK_CUSTOMERS.map(c => ({ value: c.id, label: c.name }))}
        />
        <Input
          label="Amount (GH₵)"
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="2400"
          icon={<WalletIcon className="w-4 h-4" />}
          required
        />
        <Input
          label="Scheduled Date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          icon={<CalendarIcon className="w-4 h-4" />}
          required
        />
      </form>
    </Modal>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AdminPayments() {
  const [payouts,      setPayouts]      = useState<Payout[]>(MOCK_PAYOUTS);
  const [showSchedule, setShowSchedule] = useState(false);

  function markPaid(id: string) {
    const today = new Date().toISOString().split('T')[0];
    setPayouts(prev => prev.map(p => p.id === id ? { ...p, status: 'completed', paidDate: today } : p));
  }

  function cancelPayout(id: string) {
    setPayouts(prev => prev.map(p => p.id === id ? { ...p, status: 'cancelled' as Payout['status'] } : p));
  }

  function addPayout(p: Payout) {
    setPayouts(prev => [p, ...prev]);
  }

  const scheduled  = payouts.filter(p => p.status === 'scheduled');
  const completed  = payouts.filter(p => p.status === 'completed');
  const totalAmt   = payouts.reduce((s, p) => s + p.amount, 0);

  const columns = [
    {
      key: 'customerName', header: 'Customer',
      render: (p: Payout) => <span className="font-medium text-[#0F172A]">{p.customerName}</span>,
    },
    {
      key: 'amount', header: 'Amount', align: 'right' as const,
      render: (p: Payout) => <span className="font-mono font-medium">{formatCurrency(p.amount)}</span>,
    },
    {
      key: 'scheduledDate', header: 'Scheduled Date',
      render: (p: Payout) => <span className="text-[#94A3B8]">{formatShortDate(p.scheduledDate)}</span>,
    },
    {
      key: 'paidDate', header: 'Paid Date',
      render: (p: Payout) => (
        <span className="text-[#94A3B8]">{p.paidDate ? formatShortDate(p.paidDate) : '—'}</span>
      ),
    },
    {
      key: 'status', header: 'Status',
      render: (p: Payout) => <Badge status={p.status} dot />,
    },
    {
      key: 'actions', header: '',
      render: (p: Payout) => {
        if (p.status !== 'scheduled') return null;
        return (
          <div className="flex items-center gap-2 justify-end">
            <Button
              variant="success"
              size="sm"
              icon={<CheckIcon className="w-3.5 h-3.5" />}
              onClick={(e) => { e.stopPropagation(); markPaid(p.id); }}
            >
              Mark Paid
            </Button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); cancelPayout(p.id); }}
              className="text-[#94A3B8] hover:text-[#EF4444] transition-colors p-1"
              title="Cancel payout"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        title="Payouts"
        subtitle="Manage and track all customer payout disbursements"
        action={
          <Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowSchedule(true)}>
            Schedule Payout
          </Button>
        }
      />

      {/* 3 summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <SummaryCard
          variant="blue"
          label="Scheduled Payouts"
          value={String(scheduled.length)}
          sub={`Total: ${formatCurrency(scheduled.reduce((s, p) => s + p.amount, 0))}`}
        />
        <SummaryCard
          variant="green"
          label="Completed Payouts"
          value={String(completed.length)}
          sub={`Total: ${formatCurrency(completed.reduce((s, p) => s + p.amount, 0))}`}
        />
        <SummaryCard
          variant="neutral"
          label="All-Time Total"
          value={formatCurrency(totalAmt)}
          sub={`${payouts.length} total records`}
        />
      </div>

      <Card>
        <DataTable<Payout>
          columns={columns}
          data={payouts}
          emptyMessage="No payouts found"
        />
      </Card>

      <SchedulePayoutModal
        isOpen={showSchedule}
        onClose={() => setShowSchedule(false)}
        onSchedule={addPayout}
      />
    </>
  );
}
