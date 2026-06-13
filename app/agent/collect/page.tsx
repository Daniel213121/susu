'use client';
import { useState }     from 'react';
import { useRouter }    from 'next/navigation';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card }         from '@/components/ui/Card';
import { Button }       from '@/components/ui/Button';
import { Avatar }       from '@/components/ui/Avatar';
import { Select }       from '@/components/ui/Select';
import { SearchBar }    from '@/components/ui/SearchBar';
import { SlideOver }    from '@/components/ui/SlideOver';
import {
  CheckIcon, CollectIcon, LocationIcon, ChevronRightIcon,
} from '@/components/icons/Icons';
import { MOCK_AGENTS, MOCK_CUSTOMERS, type Customer } from '@/lib/data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

const AGENT           = MOCK_AGENTS[0];
const AGENT_CUSTOMERS = MOCK_CUSTOMERS.filter(c => c.agentId === 'A1' && c.status === 'active');

// ── Frequency config ──────────────────────────────────────────────────────────

const FREQ_STYLE: Record<Customer['frequency'], { label: string; bg: string; text: string }> = {
  daily:   { label: 'Daily',   bg: 'bg-emerald-50', text: 'text-emerald-700' },
  weekly:  { label: 'Weekly',  bg: 'bg-[#EBF2FF]',  text: 'text-[#1A56DB]'  },
  monthly: { label: 'Monthly', bg: 'bg-amber-50',   text: 'text-amber-700'  },
};

const WEEK_OPTIONS = [
  { value: '19', label: 'Week 19' },
  { value: '20', label: 'Week 20' },
  { value: '21', label: 'Week 21' },
];

const MONTH_OPTIONS = [
  { value: '2025-03', label: 'March 2025' },
  { value: '2025-04', label: 'April 2025' },
  { value: '2025-05', label: 'May 2025'   },
  { value: '2025-06', label: 'June 2025'  },
];

function periodLabel(c: Customer, week: string, month: string) {
  if (c.frequency === 'daily')   return 'Today';
  if (c.frequency === 'weekly')  return `Week ${week}`;
  return MONTH_OPTIONS.find(o => o.value === month)?.label ?? month;
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AgentCollect() {
  const router = useRouter();
  const [search,    setSearch]    = useState('');
  const [selected,  setSelected]  = useState<Customer | null>(null);
  const [amount,    setAmount]    = useState('');
  const [week,      setWeek]      = useState('21');
  const [month,     setMonth]     = useState('2025-05');
  const [date,      setDate]      = useState('2025-05-30');
  const [notes,     setNotes]     = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visible = AGENT_CUSTOMERS.filter(c => {
    const q = search.toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.phone.includes(q);
  });

  function openForm(c: Customer) {
    setSelected(c);
    setAmount(String(c.monthlyAmount));
    setSubmitted(false);
  }

  function closeForm() {
    setSelected(null);
    setAmount('');
    setNotes('');
    setSubmitted(false);
  }

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    if (!selected || !amount) return;
    setSubmitted(true);
  }

  const freq   = selected?.frequency;
  const fStyle = freq ? FREQ_STYLE[freq] : null;

  return (
    <>
      <PageHeader title="Record Collection" subtitle="Tap a customer to log their payment" />

      <div className="max-w-2xl mx-auto">
        <Card>
          {/* Search */}
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search customers…"
            className="mb-4"
          />

          {/* Customer list */}
          <div className="space-y-2">
            {visible.map(c => {
              const fs = FREQ_STYLE[c.frequency];
              const isActive = selected?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onPointerDown={e => e.preventDefault()}
                  onClick={() => openForm(c)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left group ${
                    isActive
                      ? 'border-[#1A56DB] bg-[#EBF2FF]/40'
                      : 'border-[#F1F5F9] hover:border-[#E2E8F0] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <Avatar name={c.name} role="customer" size="sm" />

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-[#0F172A] truncate">{c.name}</p>
                    <p className="text-xs text-[#94A3B8]">{c.phone}</p>
                  </div>

                  {/* Frequency + amount */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${fs.bg} ${fs.text}`}>
                      {fs.label}
                    </span>
                    <span className="text-xs font-mono font-medium text-[#475569]">
                      {formatCurrency(c.monthlyAmount)}
                    </span>
                    <ChevronRightIcon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#1A56DB]' : 'text-[#CBD5E1] group-hover:text-[#94A3B8]'}`} />
                  </div>
                </button>
              );
            })}

            {visible.length === 0 && (
              <p className="text-center text-sm text-[#94A3B8] py-8">No customers match your search</p>
            )}
          </div>

          <p className="text-center text-xs text-[#CBD5E1] mt-4">
            {AGENT_CUSTOMERS.length} customer{AGENT_CUSTOMERS.length !== 1 ? 's' : ''} assigned to {AGENT.zone}
          </p>
        </Card>
      </div>

      {/* ── SlideOver: Collection form / Success ─────────────────────────── */}
      <SlideOver
        open={!!selected}
        onClose={closeForm}
        title={submitted
          ? 'Collection Recorded ✓'
          : `Collect from ${selected?.name ?? ''}`}
        width={440}
        footer={
          submitted ? (
            <div className="flex gap-3 w-full">
              <Button variant="secondary" className="flex-1" onClick={closeForm}>
                Record Another
              </Button>
              <Button className="flex-1" onClick={() => { closeForm(); router.push('/agent/dashboard'); }}>
                Dashboard
              </Button>
            </div>
          ) : (
            <>
              <Button variant="ghost" onClick={closeForm}>Cancel</Button>
              <Button
                type="submit"
                form="collect-form"
                disabled={!amount}
                icon={<CollectIcon className="w-4 h-4" />}
              >
                {freq ? `Record ${FREQ_STYLE[freq].label}` : 'Record'}
              </Button>
            </>
          )
        }
      >
        {submitted ? (
          /* ── Success ── */
          <div className="flex flex-col items-center text-center pt-4">
            <div className="animate-scale-in w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckIcon className="w-7 h-7 text-emerald-600" />
              </div>
            </div>
            <h3 className="font-display font-bold text-xl text-[#0F172A] mb-1">Saved!</h3>
            <p className="text-sm text-[#94A3B8] mb-7">Payment logged successfully.</p>

            <div className="grid grid-cols-2 gap-3 w-full text-left">
              {[
                { label: 'Customer',  value: selected!.name },
                { label: 'Frequency', value: FREQ_STYLE[selected!.frequency].label },
                { label: 'Amount',    value: formatCurrency(Number(amount)) },
                { label: 'Period',    value: periodLabel(selected!, week, month) },
                { label: 'Date',      value: formatShortDate(date) },
                { label: 'Notes',     value: notes || '—' },
              ].map(s => (
                <div key={s.label} className="bg-[#F8FAFC] rounded-xl p-3">
                  <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider">{s.label}</p>
                  <p className="font-medium text-sm text-[#0F172A] mt-0.5 truncate">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

        ) : (
          /* ── Form ── */
          <>
            {/* Customer preview strip */}
            {selected && fStyle && (
              <div className="flex items-center gap-3 bg-gradient-to-r from-[#1A56DB] to-[#0EA5E9] rounded-xl p-4 mb-6 text-white">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-display font-bold text-sm flex-shrink-0">
                  {selected.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white">{selected.name}</p>
                  <p className="text-white/70 text-xs flex items-center gap-1">
                    <LocationIcon className="w-3 h-3" />{selected.zone}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-white/70 text-[10px] uppercase tracking-wider">Due</p>
                  <p className="font-display font-bold text-white">{formatCurrency(selected.monthlyAmount)}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${fStyle.bg} ${fStyle.text}`}>
                    {fStyle.label}
                  </span>
                </div>
              </div>
            )}

            <form id="collect-form" onSubmit={handleSubmit} className="space-y-5">
              {/* Large amount input */}
              <div>
                <p className="text-sm font-medium text-[#334155] mb-2">
                  Amount (GH₵)
                  {selected && (
                    <span className="ml-2 text-xs font-normal text-[#94A3B8]">
                      agreed: {formatCurrency(selected.monthlyAmount)}
                    </span>
                  )}
                </p>
                <div className="flex items-center gap-2 pb-2 border-b-2 border-[#1A56DB]">
                  <span className="text-2xl font-bold text-[#94A3B8]">GH₵</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="0.00"
                    required
                    className="flex-1 text-2xl font-mono font-bold text-[#0F172A] bg-transparent border-0 focus:outline-none placeholder:text-[#CBD5E1]"
                  />
                </div>
              </div>

              {/* Period selector — adapts to frequency */}
              <div className="grid grid-cols-2 gap-4">
                {selected?.frequency === 'weekly' && (
                  <Select label="Week" value={week} onChange={e => setWeek(e.target.value)} options={WEEK_OPTIONS} />
                )}
                {selected?.frequency === 'monthly' && (
                  <Select label="Month" value={month} onChange={e => setMonth(e.target.value)} options={MONTH_OPTIONS} />
                )}
                {selected?.frequency === 'daily' && (
                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-[#334155]">Schedule</p>
                    <div className="flex items-center px-3.5 py-2.5 bg-emerald-50 border border-emerald-100 rounded-xl">
                      <span className="text-xs font-semibold text-emerald-700">Daily collection</span>
                    </div>
                  </div>
                )}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#334155] block">Collection Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] px-3.5 py-2.5 focus:outline-none focus:bg-white focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#334155] block">Notes (optional)</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Any notes about this collection…"
                  rows={3}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] placeholder:text-[#CBD5E1] px-3.5 py-2.5 resize-none focus:outline-none focus:bg-white focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
                />
              </div>
            </form>
          </>
        )}
      </SlideOver>
    </>
  );
}
