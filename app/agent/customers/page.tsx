'use client';
import { useState }   from 'react';
import { useRouter }  from 'next/navigation';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button }     from '@/components/ui/Button';
import { Badge }      from '@/components/ui/Badge';
import { Avatar }     from '@/components/ui/Avatar';
import { SearchBar }  from '@/components/ui/SearchBar';
import { PlusIcon, PhoneIcon, WalletIcon, CollectIcon } from '@/components/icons/Icons';
import { MOCK_AGENTS, MOCK_CUSTOMERS, type Customer } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { CustomerRegistration } from '@/components/features/CustomerRegistration';

const AGENT           = MOCK_AGENTS[0];
const AGENT_CUSTOMERS = MOCK_CUSTOMERS.filter(c => c.agentId === 'A1');

// ── Customer card ─────────────────────────────────────────────────────────────

function CustomerCard({ c, onRecord }: { c: Customer; onRecord: () => void }) {
  return (
    <div className="bg-white rounded-[12px] border border-[#F1F5F9] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5">
      <div className="flex items-start gap-3 mb-4">
        <Avatar name={c.name} role="customer" size="md" />
        <div className="flex-1 min-w-0">
          <p className="font-display font-semibold text-[#0F172A] truncate">{c.name}</p>
          <p className="text-xs text-[#94A3B8] mt-0.5 flex items-center gap-1">
            <PhoneIcon className="w-3 h-3" /><span suppressHydrationWarning>{c.phone}</span>
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Badge status={c.status} dot />
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
            c.frequency === 'daily'   ? 'bg-emerald-50 text-emerald-700' :
            c.frequency === 'weekly'  ? 'bg-[#EBF2FF] text-[#1A56DB]'   :
                                        'bg-amber-50 text-amber-700'
          }`}>{c.frequency}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-[#F8FAFC] rounded-xl p-2.5 text-center">
          <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider">Per Collection</p>
          <p className="font-bold text-sm text-[#0F172A] mt-0.5">{formatCurrency(c.monthlyAmount)}</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-2.5 text-center">
          <p className="text-[10px] text-[#94A3B8] uppercase tracking-wider">Balance</p>
          <p className="font-bold text-sm text-[#0F172A] mt-0.5">{formatCurrency(c.balance)}</p>
        </div>
      </div>

      <Button
        variant="secondary" size="sm" className="w-full"
        icon={<CollectIcon className="w-3.5 h-3.5" />}
        onClick={onRecord}
        disabled={c.status === 'inactive'}
      >
        Record Collection
      </Button>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AgentCustomers() {
  const router  = useRouter();
  const [search,  setSearch]  = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const filtered = AGENT_CUSTOMERS.filter(c => {
    const q = search.toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.phone.includes(q);
  });

  return (
    <>
      <PageHeader
        title="My Customers"
        subtitle={`${AGENT_CUSTOMERS.length} assigned to ${AGENT.zone}`}
        action={<Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowAdd(true)}>Add Customer</Button>}
      />

      <div className="mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or phone…" className="max-w-sm" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => (
          <CustomerCard key={c.id} c={c} onRecord={() => router.push('/agent/collect')} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-sm text-[#94A3B8]">
            No customers match your search
          </div>
        )}
      </div>

      <CustomerRegistration mode="agent" agent={AGENT} isOpen={showAdd} onClose={() => setShowAdd(false)} />
    </>
  );
}
