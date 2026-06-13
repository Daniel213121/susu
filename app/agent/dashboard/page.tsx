'use client';
import { useRouter }   from 'next/navigation';
import { PageHeader }  from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge }       from '@/components/ui/Badge';
import { Button }      from '@/components/ui/Button';
import { Avatar }      from '@/components/ui/Avatar';
import { DataTable }   from '@/components/ui/DataTable';
import { RingProgress } from '@/components/ui/RingProgress';
import {
  LocationIcon, CollectIcon,
} from '@/components/icons/Icons';
import { MOCK_AGENTS, MOCK_CUSTOMERS, MOCK_CONTRIBUTIONS, type Contribution } from '@/lib/data';
import { formatCurrency, formatShortDate, progressColor } from '@/lib/utils';

const AGENT          = MOCK_AGENTS[0];
const AGENT_CUSTOMERS = MOCK_CUSTOMERS.filter(c => c.agentId === 'A1');
const AGENT_CONTRIBS  = MOCK_CONTRIBUTIONS.filter(c => c.agentId === 'A1');

const pct = Math.round((AGENT.todayCollected / AGENT.todayTarget) * 100);

const todayContribs  = AGENT_CONTRIBS.filter(c => c.week === 'wk21');
const collectedMap   = new Map(todayContribs.map(c => [c.customerId, c.status]));

const weekContribs   = AGENT_CONTRIBS.filter(c => c.week === 'wk21');

const recentCols = [
  { key: 'customerName', header: 'Customer',
    render: (r: Contribution) => <span className="font-medium text-[#0F172A]">{r.customerName}</span> },
  { key: 'amount', header: 'Amount', align: 'right' as const,
    render: (r: Contribution) => <span className="font-mono">{formatCurrency(r.amount)}</span> },
  { key: 'date', header: 'Date',
    render: (r: Contribution) => <span className="text-[#94A3B8]">{formatShortDate(r.date)}</span> },
  { key: 'status', header: 'Status',
    render: (r: Contribution) => <Badge status={r.status} dot /> },
];

export default function AgentDashboard() {
  const router = useRouter();

  return (
    <>
      <PageHeader title="My Dashboard" subtitle={`Welcome back, ${AGENT.name}`} />

      {/* Hero gradient card */}
      <div className="relative bg-gradient-to-br from-[#1239A5] via-[#1A56DB] to-[#0EA5E9] rounded-[16px] p-4 sm:p-6 mb-6 overflow-hidden text-white">
        <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-white/5" />
        <div className="absolute right-24 bottom-4 w-24 h-24 rounded-full bg-white/[0.06]" />

        <div className="relative flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-white/60 text-xs sm:text-sm mb-1">Today's Collection Progress</p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white truncate">{AGENT.name}</h2>
            <p className="text-white/60 text-xs sm:text-sm mt-1 flex items-center gap-1.5">
              <LocationIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
              {AGENT.zone}
            </p>
          </div>
          <RingProgress
            pct={pct} size={80} stroke={7}
            trackColor="#FFFFFF20" barColor="#FFFFFF"
            label={
              <div className="text-center">
                <p className="font-display font-bold text-lg text-white">{pct}%</p>
                <p className="text-white/60 text-[9px]">target</p>
              </div>
            }
          />
        </div>

        <div className="relative mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/10 grid grid-cols-3 gap-2 sm:gap-6">
          {[
            { label: 'Collected',  value: formatCurrency(AGENT.todayCollected) },
            { label: 'Target',     value: formatCurrency(AGENT.todayTarget) },
            { label: 'Remaining',  value: formatCurrency(AGENT.todayTarget - AGENT.todayCollected) },
          ].map(s => (
            <div key={s.label}>
              <p className="text-white/60 text-[10px] sm:text-xs">{s.label}</p>
              <p className="font-display font-bold text-sm sm:text-base text-white">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2-col: collection list + recent */}
      <div className="grid lg:grid-cols-2 gap-5">

        {/* Today's collection list */}
        <Card>
          <CardHeader title="Today's Collection List" subtitle={`${AGENT_CUSTOMERS.length} assigned customers`} />
          <div className="space-y-2">
            {AGENT_CUSTOMERS.map(c => {
              const status = collectedMap.get(c.id);
              return (
                <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl border border-[#F1F5F9] hover:border-[#E2E8F0] transition-colors">
                  <Avatar name={c.name} role="customer" size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-[#0F172A] truncate">{c.name}</p>
                    <p className="text-xs text-[#94A3B8]">{formatCurrency(c.monthlyAmount)}</p>
                  </div>
                  {status ? (
                    <Badge status={status} dot />
                  ) : (
                    <Button
                      variant="secondary" size="sm"
                      icon={<CollectIcon className="w-3.5 h-3.5" />}
                      onClick={() => router.push('/agent/collect')}
                    >
                      Record
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Recent collections (this week) */}
        <Card>
          <CardHeader title="This Week's Collections" subtitle="Week 21" />
          <DataTable<Contribution>
            columns={recentCols}
            data={weekContribs}
            emptyMessage="No collections this week"
          />
        </Card>

      </div>
    </>
  );
}
