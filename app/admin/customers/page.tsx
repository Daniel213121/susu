'use client';
import { useState } from 'react';
import { PageHeader }  from '@/components/ui/PageHeader';
import { Card }        from '@/components/ui/Card';
import { Button }      from '@/components/ui/Button';
import { Badge }       from '@/components/ui/Badge';
import { Avatar }      from '@/components/ui/Avatar';
import { SlideOver }   from '@/components/ui/SlideOver';
import { DataTable }   from '@/components/ui/DataTable';
import { SearchBar }   from '@/components/ui/SearchBar';
import { Select }      from '@/components/ui/Select';
import { PlusIcon, PhoneIcon, LocationIcon, CalendarIcon, WalletIcon, UserIcon } from '@/components/icons/Icons';
import { MOCK_CUSTOMERS, MOCK_CONTRIBUTIONS, type Customer, type Contribution } from '@/lib/data';
import { formatCurrency, formatShortDate, getInitials, agentById } from '@/lib/utils';
import { CustomerRegistration } from '@/components/features/CustomerRegistration';

// ── View Customer modal ───────────────────────────────────────────────────────

const historyColumns = [
  { key: 'week',   header: 'Week' },
  {
    key: 'date', header: 'Date',
    render: (r: Contribution) => <span className="text-[#94A3B8]">{formatShortDate(r.date)}</span>,
  },
  {
    key: 'amount', header: 'Amount', align: 'right' as const,
    render: (r: Contribution) => <span className="font-mono font-medium">{formatCurrency(r.amount)}</span>,
  },
  {
    key: 'status', header: 'Status',
    render: (r: Contribution) => <Badge status={r.status} dot />,
  },
];

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5 py-2.5 border-b border-[#F8FAFC] last:border-0">
      <span className="text-[#94A3B8] mt-0.5 flex-shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] text-[#94A3B8] uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-[#0F172A] mt-0.5" suppressHydrationWarning>{value}</p>
      </div>
    </div>
  );
}

function ViewCustomerSlideOver({ customer, onClose }: { customer: Customer | null; onClose: () => void }) {
  const history = customer ? MOCK_CONTRIBUTIONS.filter(c => c.customerId === customer.id) : [];
  const agent   = customer ? agentById(customer.agentId) : null;

  return (
    <SlideOver open={!!customer} onClose={onClose} title="Customer Details" width={480}>
      {customer && (
        <>
          {/* Header */}
          <div className="flex items-center gap-4 mb-6 pb-5 border-b border-[#F1F5F9]">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-display font-bold text-lg flex-shrink-0">
              {getInitials(customer.name)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-lg text-[#0F172A]">{customer.name}</h3>
              <p className="text-sm text-[#94A3B8]">{customer.id} · {customer.zone}</p>
            </div>
            <Badge status={customer.status} dot />
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-x-4 mb-6">
            <InfoRow icon={<PhoneIcon    className="w-4 h-4" />} label="Phone"          value={customer.phone} />
            <InfoRow icon={<LocationIcon className="w-4 h-4" />} label="Zone"           value={customer.zone} />
            <InfoRow icon={<UserIcon     className="w-4 h-4" />} label="Agent"          value={agent?.name ?? '—'} />
            <InfoRow icon={<CalendarIcon className="w-4 h-4" />} label="Join Date"      value={formatShortDate(customer.joinDate)} />
            <InfoRow icon={<WalletIcon   className="w-4 h-4" />} label="Per Collection" value={formatCurrency(customer.monthlyAmount)} />
            <InfoRow icon={<WalletIcon   className="w-4 h-4" />} label="Balance"        value={formatCurrency(customer.balance)} />
          </div>

          {/* 3 stat chips */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: 'Contributions', value: String(customer.totalContributions) },
              { label: 'Next Payout',   value: formatShortDate(customer.nextPayout) },
              { label: 'Balance',       value: formatCurrency(customer.balance) },
            ].map(s => (
              <div key={s.label} className="bg-[#F8FAFC] rounded-xl p-3 text-center">
                <p className="text-[11px] text-[#94A3B8] uppercase tracking-wider">{s.label}</p>
                <p className="font-display font-bold text-sm text-[#0F172A] mt-1">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Contribution history */}
          <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
            Contribution History
          </p>
          <div className="border border-[#F1F5F9] rounded-xl overflow-hidden">
            <DataTable<Contribution>
              columns={historyColumns}
              data={history}
              emptyMessage="No contributions yet"
            />
          </div>
        </>
      )}
    </SlideOver>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

const STATUS_OPTIONS = [
  { value: 'all',      label: 'All Statuses' },
  { value: 'active',   label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

const customerColumns = [
  {
    key: 'name', header: 'Customer',
    render: (c: Customer) => (
      <div className="flex items-center gap-3">
        <Avatar name={c.name} role="customer" size="sm" />
        <div>
          <p className="font-medium text-[#0F172A]">{c.name}</p>
          <p className="text-xs text-[#94A3B8]">{c.id}</p>
        </div>
      </div>
    ),
  },
  { key: 'phone', header: 'Phone',
    render: (c: Customer) => <span className="text-[#475569]" suppressHydrationWarning>{c.phone}</span>,
  },
  { key: 'zone',  header: 'Zone',
    render: (c: Customer) => <span className="text-[#475569]">{c.zone}</span>,
  },
  {
    key: 'agentId', header: 'Agent',
    render: (c: Customer) => (
      <span className="text-[#475569]">{agentById(c.agentId)?.name ?? '—'}</span>
    ),
  },
  {
    key: 'monthlyAmount', header: 'Monthly', align: 'right' as const,
    render: (c: Customer) => <span className="font-mono">{formatCurrency(c.monthlyAmount)}</span>,
  },
  {
    key: 'balance', header: 'Balance', align: 'right' as const,
    render: (c: Customer) => <span className="font-mono font-medium">{formatCurrency(c.balance)}</span>,
  },
  {
    key: 'status', header: 'Status',
    render: (c: Customer) => <Badge status={c.status} dot />,
  },
];

export default function AdminCustomers() {
  const [search,       setSearch]       = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAdd,      setShowAdd]      = useState(false);
  const [selected,     setSelected]     = useState<Customer | null>(null);

  const filtered = MOCK_CUSTOMERS.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.zone.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle={`${MOCK_CUSTOMERS.length} total customers`}
        action={
          <Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowAdd(true)}>
            Add Customer
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by name, phone or zone…"
            className="flex-1"
          />
          <Select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            options={STATUS_OPTIONS}
            className="sm:w-44"
          />
        </div>

        <DataTable<Customer>
          columns={customerColumns}
          data={filtered}
          onRowClick={c => setSelected(c)}
          emptyMessage="No customers match your search"
        />
      </Card>

      <CustomerRegistration mode="admin" isOpen={showAdd} onClose={() => setShowAdd(false)} />
      <ViewCustomerSlideOver customer={selected} onClose={() => setSelected(null)} />
    </>
  );
}
