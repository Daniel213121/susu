'use client';
import { useState } from 'react';
import { PageHeader }    from '@/components/ui/PageHeader';
import { Card }          from '@/components/ui/Card';
import { Button }        from '@/components/ui/Button';
import { Badge }         from '@/components/ui/Badge';
import { Avatar }        from '@/components/ui/Avatar';
import { Modal }         from '@/components/ui/Modal';
import { DataTable }     from '@/components/ui/DataTable';
import { SearchBar }     from '@/components/ui/SearchBar';
import { Select }        from '@/components/ui/Select';
import { Input }         from '@/components/ui/Input';
import { ProgressBar }   from '@/components/ui/ProgressBar';
import { RingProgress }  from '@/components/ui/RingProgress';
import {
  PlusIcon, PhoneIcon, EmailIcon, LocationIcon,
  CalendarIcon, CustomersIcon, UserIcon,
} from '@/components/icons/Icons';
import {
  MOCK_AGENTS, MOCK_CUSTOMERS, ZONE_REGIONS,
  type Agent, type Customer,
} from '@/lib/data';
import {
  formatCurrency, formatShortDate, progressColor, getInitials,
} from '@/lib/utils';

// ── View Agent modal ──────────────────────────────────────────────────────────

const custCols = [
  {
    key: 'name', header: 'Customer',
    render: (c: Customer) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={c.name} role="customer" size="xs" />
        <span className="font-medium text-[#0F172A]">{c.name}</span>
      </div>
    ),
  },
  {
    key: 'monthlyAmount', header: 'Monthly', align: 'right' as const,
    render: (c: Customer) => <span className="font-mono">{formatCurrency(c.monthlyAmount)}</span>,
  },
  {
    key: 'status', header: 'Status',
    render: (c: Customer) => <Badge status={c.status} dot />,
  },
];

function ViewAgentModal({ agent, onClose }: { agent: Agent | null; onClose: () => void }) {
  if (!agent) return null;
  const customers = MOCK_CUSTOMERS.filter(c => c.agentId === agent.id);
  const pct = agent.todayTarget > 0
    ? Math.min(100, Math.round((agent.todayCollected / agent.todayTarget) * 100))
    : 0;

  return (
    <Modal isOpen={!!agent} onClose={onClose} title="Agent Details" size="lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-5 mb-5 border-b border-[#F1F5F9]">
        <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-display font-bold text-xl flex-shrink-0">
          {getInitials(agent.name)}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="font-display font-bold text-lg text-[#0F172A]">{agent.name}</h3>
          <p className="text-sm text-[#94A3B8]">{agent.id} · {agent.zone}</p>
          <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
            <Badge status={agent.status} dot />
          </div>
        </div>
        {/* Ring progress */}
        <div className="flex-shrink-0 flex flex-col items-center gap-1">
          <RingProgress
            pct={pct}
            size={96}
            stroke={8}
            trackColor="#F1F5F9"
            barColor={progressColor(pct)}
            label={
              <span className="font-display font-bold text-lg" style={{ color: progressColor(pct) }}>
                {pct}%
              </span>
            }
          />
          <p className="text-[11px] text-[#94A3B8]">Today's target</p>
        </div>
      </div>

      {/* 3 stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Customers',      value: String(agent.totalCustomers) },
          { label: 'Today Collected', value: formatCurrency(agent.todayCollected) },
          { label: 'Join Date',       value: formatShortDate(agent.joinDate) },
        ].map(s => (
          <div key={s.label} className="bg-[#F8FAFC] rounded-xl p-3 text-center">
            <p className="text-[11px] text-[#94A3B8] uppercase tracking-wider">{s.label}</p>
            <p className="font-display font-bold text-sm text-[#0F172A] mt-1 truncate">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Contact row */}
      <div className="flex flex-wrap gap-3 mb-5 text-sm text-[#475569]">
        <span className="flex items-center gap-1.5"><PhoneIcon className="w-3.5 h-3.5 text-[#94A3B8]" /><span suppressHydrationWarning>{agent.phone}</span></span>
        <span className="flex items-center gap-1.5"><EmailIcon className="w-3.5 h-3.5 text-[#94A3B8]" />{agent.email}</span>
        <span className="flex items-center gap-1.5"><LocationIcon className="w-3.5 h-3.5 text-[#94A3B8]" />{agent.zone}</span>
      </div>

      {/* Assigned customers */}
      <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
        Assigned Customers ({customers.length})
      </p>
      <div className="border border-[#F1F5F9] rounded-xl overflow-hidden">
        <DataTable<Customer>
          columns={custCols}
          data={customers}
          emptyMessage="No customers assigned"
        />
      </div>
    </Modal>
  );
}

// ── Add Agent modal ───────────────────────────────────────────────────────────

const ZONE_OPTIONS = Object.values(ZONE_REGIONS).flat();

function AddAgentModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [name,  setName]  = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [zone,  setZone]  = useState(ZONE_OPTIONS[0]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Agent"
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="add-agent-form">Add Agent</Button>
        </>
      }
    >
      <form id="add-agent-form" onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full name"     value={name}  onChange={e => setName(e.target.value)}  placeholder="Ama Owusu"         icon={<UserIcon     className="w-4 h-4" />} required />
        <Input label="Phone number"  value={phone} onChange={e => setPhone(e.target.value)} placeholder="0244-000-000"      icon={<PhoneIcon    className="w-4 h-4" />} required />
        <Input label="Email address" value={email} onChange={e => setEmail(e.target.value)} placeholder="agent@xyz.com"     icon={<EmailIcon    className="w-4 h-4" />} required type="email" />
        <Select label="Zone" value={zone} onChange={e => setZone(e.target.value)} options={ZONE_OPTIONS} />
      </form>
    </Modal>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

const STATUS_OPTIONS = [
  { value: 'all',      label: 'All Statuses' },
  { value: 'active',   label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

const agentColumns = [
  {
    key: 'name', header: 'Agent',
    render: (a: Agent) => (
      <div className="flex items-center gap-3">
        <Avatar name={a.name} role="agent" size="sm" />
        <div>
          <p className="font-medium text-[#0F172A]">{a.name}</p>
          <p className="text-xs text-[#94A3B8]">{a.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: 'zone', header: 'Zone',
    render: (a: Agent) => <span className="text-[#475569]">{a.zone}</span>,
  },
  {
    key: 'totalCustomers', header: 'Customers', align: 'right' as const,
    render: (a: Agent) => (
      <span className="inline-flex items-center gap-1 font-medium">
        <CustomersIcon className="w-3.5 h-3.5 text-[#94A3B8]" />{a.totalCustomers}
      </span>
    ),
  },
  {
    key: 'todayCollected', header: 'Today\'s Progress',
    render: (a: Agent) => {
      const pct = a.todayTarget > 0 ? Math.min(100, Math.round(a.todayCollected / a.todayTarget * 100)) : 0;
      return (
        <div className="w-32">
          <div className="flex justify-between text-[11px] text-[#94A3B8] mb-1">
            <span>{formatCurrency(a.todayCollected)}</span>
            <span>{pct}%</span>
          </div>
          <ProgressBar value={a.todayCollected} target={a.todayTarget} color={progressColor(pct)} />
        </div>
      );
    },
  },
  {
    key: 'status', header: 'Status',
    render: (a: Agent) => <Badge status={a.status} dot />,
  },
];

export default function AdminAgents() {
  const [search,       setSearch]       = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAdd,      setShowAdd]      = useState(false);
  const [selected,     setSelected]     = useState<Agent | null>(null);

  const filtered = MOCK_AGENTS.filter(a => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      a.name.toLowerCase().includes(q) ||
      a.zone.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'all' || a.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <PageHeader
        title="Agents"
        subtitle={`${MOCK_AGENTS.length} registered agents`}
        action={
          <Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowAdd(true)}>
            Add Agent
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name, zone or email…" className="flex-1" />
          <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} options={STATUS_OPTIONS} className="sm:w-44" />
        </div>
        <DataTable<Agent>
          columns={agentColumns}
          data={filtered}
          onRowClick={a => setSelected(a)}
          emptyMessage="No agents match your search"
        />
      </Card>

      <AddAgentModal  isOpen={showAdd}   onClose={() => setShowAdd(false)} />
      <ViewAgentModal agent={selected}   onClose={() => setSelected(null)} />
    </>
  );
}
