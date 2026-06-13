'use client';
import { useState }    from 'react';
import { PageHeader }  from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }      from '@/components/ui/Button';
import { Input }       from '@/components/ui/Input';
import { Badge }       from '@/components/ui/Badge';
import { CheckIcon, CalendarIcon, ReportsIcon } from '@/components/icons/Icons';
import { MOCK_AGENTS, MOCK_CUSTOMERS, PAST_REPORTS } from '@/lib/data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

const AGENT           = MOCK_AGENTS[0];
const AGENT_CUSTOMERS = MOCK_CUSTOMERS.filter(c => c.agentId === 'A1');

export default function AgentReports() {
  const [date,      setDate]      = useState('2025-05-29');
  const [collected, setCollected] = useState('');
  const [visited,   setVisited]   = useState('');
  const [made,      setMade]      = useState('');
  const [pending,   setPending]   = useState('');
  const [checks,    setChecks]    = useState<Record<string, boolean>>({
    C1: true, C2: true, C10: false,
  });
  const [notes,     setNotes]     = useState('');
  const [submitted, setSubmitted] = useState(false);

  function toggleCheck(id: string) {
    setChecks(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHeader title="Daily Reports" subtitle="Submit your end-of-day collection report" />

      <div className="grid lg:grid-cols-2 gap-5">

        {/* Report form */}
        <Card>
          <CardHeader title="Submit Report" subtitle={submitted ? 'Submitted successfully' : "Today's summary"} />

          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckIcon className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A] mb-1">Report Submitted!</h3>
              <p className="text-sm text-[#94A3B8] mb-2">Your daily report for {formatShortDate(date)} has been logged.</p>
              <div className="grid grid-cols-2 gap-2 mt-5 text-left max-w-xs mx-auto">
                {[
                  { label: 'Collected',         value: collected ? formatCurrency(Number(collected)) : '—' },
                  { label: 'Customers Visited',  value: visited  || '—' },
                  { label: 'Collections Made',   value: made     || '—' },
                  { label: 'Pending',            value: pending  || '—' },
                ].map(s => (
                  <div key={s.label} className="bg-[#F8FAFC] rounded-xl p-2.5">
                    <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider">{s.label}</p>
                    <p className="font-semibold text-sm text-[#0F172A] mt-0.5">{s.value}</p>
                  </div>
                ))}
              </div>
              <Button variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>
                Edit Report
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#334155] block">Report Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] px-3.5 py-2.5 focus:outline-none focus:bg-white focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input label="Total Collected (GH₵)" type="number" value={collected} onChange={e => setCollected(e.target.value)} placeholder="0" required />
                <Input label="Customers Visited"     type="number" value={visited}   onChange={e => setVisited(e.target.value)}   placeholder="0" required />
                <Input label="Collections Made"      type="number" value={made}      onChange={e => setMade(e.target.value)}      placeholder="0" required />
                <Input label="Pending"               type="number" value={pending}   onChange={e => setPending(e.target.value)}   placeholder="0" />
              </div>

              {/* Customer checklist */}
              <div>
                <p className="text-sm font-medium text-[#334155] mb-2">Customers Visited</p>
                <div className="space-y-2">
                  {AGENT_CUSTOMERS.map(c => (
                    <label key={c.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F8FAFC] cursor-pointer transition-colors">
                      <input
                        type="checkbox"
                        checked={checks[c.id] ?? false}
                        onChange={() => toggleCheck(c.id)}
                        className="w-4 h-4 accent-[#1A56DB] rounded"
                      />
                      <span className="text-sm font-medium text-[#334155]">{c.name}</span>
                      <span className="text-xs text-[#94A3B8] ml-auto">{formatCurrency(c.monthlyAmount)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#334155] block">Notes</label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Any additional notes for today's report…"
                  rows={3}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] placeholder:text-[#CBD5E1] px-3.5 py-2.5 resize-none focus:outline-none focus:bg-white focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
                />
              </div>

              <Button type="submit" size="lg" className="w-full" icon={<ReportsIcon className="w-4 h-4" />}>
                Submit Report
              </Button>
            </form>
          )}
        </Card>

        {/* Past reports */}
        <Card padding={false}>
          <div className="px-5 pt-5 pb-3 border-b border-[#F1F5F9]">
            <CardHeader title="Past Reports" subtitle={`${PAST_REPORTS.length} submitted reports`} className="mb-0" />
          </div>
          <div className="divide-y divide-[#F1F5F9]">
            {PAST_REPORTS.map((r, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className="w-9 h-9 rounded-xl bg-[#EBF2FF] text-[#1A56DB] flex items-center justify-center flex-shrink-0">
                  <CalendarIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0F172A]">{formatShortDate(r.date)}</p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {formatCurrency(r.collected)} · {r.customers} customer{r.customers !== 1 ? 's' : ''}
                  </p>
                </div>
                <Badge status={r.status} dot />
              </div>
            ))}
          </div>
        </Card>

      </div>
    </>
  );
}
