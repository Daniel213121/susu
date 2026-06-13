'use client';
import { useState } from 'react';
import { PageHeader }  from '@/components/ui/PageHeader';
import { StatCard }    from '@/components/ui/StatCard';
import { Button }      from '@/components/ui/Button';
import { Modal }       from '@/components/ui/Modal';
import { Input }       from '@/components/ui/Input';
import { Select }      from '@/components/ui/Select';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  PlusIcon, LocationIcon, CustomersIcon, AgentsIcon, WalletIcon, MapIcon,
} from '@/components/icons/Icons';
import {
  MOCK_AGENTS, MOCK_CUSTOMERS, ZONE_REGIONS, buildZones,
} from '@/lib/data';
import { formatCurrency, progressColor } from '@/lib/utils';

// ── Region helper ─────────────────────────────────────────────────────────────

function getRegion(zone: string): string {
  for (const [region, zones] of Object.entries(ZONE_REGIONS)) {
    if (zones.includes(zone)) return region;
  }
  return 'Ghana';
}

// ── Add Zone modal ────────────────────────────────────────────────────────────

function AddZoneModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [name,   setName]   = useState('');
  const [region, setRegion] = useState(Object.keys(ZONE_REGIONS)[0]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen} onClose={onClose} title="Add Zone" size="sm"
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit" form="add-zone-form">Add Zone</Button></>}
    >
      <form id="add-zone-form" onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Zone name"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Spintex"
          icon={<LocationIcon className="w-4 h-4" />}
          required
        />
        <Select
          label="Region"
          value={region}
          onChange={e => setRegion(e.target.value)}
          options={Object.keys(ZONE_REGIONS)}
        />
      </form>
    </Modal>
  );
}

// ── Zone card ─────────────────────────────────────────────────────────────────

function ZoneCard({ zone }: { zone: ReturnType<typeof buildZones>[0] }) {
  const region      = getRegion(zone.zone);
  const volume      = zone.customers.reduce((s, c) => s + c.monthlyAmount, 0);
  const collected   = zone.agents.reduce((s, a) => s + a.todayCollected, 0);
  const target      = zone.agents.reduce((s, a) => s + a.todayTarget, 0);
  const pct         = target > 0 ? Math.min(100, Math.round(collected / target * 100)) : 0;
  const activeAgents = zone.agents.filter(a => a.status === 'active').length;

  return (
    <div className="bg-white rounded-[12px] border border-[#F1F5F9] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#EBF2FF] text-[#1A56DB] flex items-center justify-center flex-shrink-0">
          <LocationIcon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-[#0F172A]">{zone.zone}</p>
          <p className="text-xs text-[#94A3B8]">{region}</p>
        </div>
      </div>

      {/* Mini stats */}
      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <AgentsIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span className="text-sm font-medium text-[#334155]">{activeAgents}</span>
          <span className="text-xs text-[#94A3B8]">agent{activeAgents !== 1 ? 's' : ''}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CustomersIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span className="text-sm font-medium text-[#334155]">{zone.customers.length}</span>
          <span className="text-xs text-[#94A3B8]">customer{zone.customers.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-[#94A3B8]">Today's collection</span>
          <span className="font-medium" style={{ color: progressColor(pct) }}>{pct}%</span>
        </div>
        <ProgressBar value={collected} target={target} height="h-2" color={progressColor(pct)} />
      </div>

      {/* Volume */}
      <div className="flex items-center gap-1.5 text-sm">
        <WalletIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
        <span className="text-[#94A3B8]">Monthly volume:</span>
        <span className="font-medium text-[#0F172A]">{formatCurrency(volume)}</span>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function AdminZones() {
  const [showAdd, setShowAdd] = useState(false);
  const zones = buildZones();

  const totalVolume   = MOCK_CUSTOMERS.reduce((s, c) => s + c.monthlyAmount, 0);
  const activeZones   = zones.filter(z => z.agents.some(a => a.status === 'active')).length;

  return (
    <>
      <PageHeader
        title="Zones"
        subtitle="Collection zones and regional performance"
        action={<Button icon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowAdd(true)}>Add Zone</Button>}
      />

      {/* StatCards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard variant="primary"
          icon={<MapIcon        className="w-5 h-5" />}
          label="Total Zones"       value={String(zones.length)}
          trend={`${activeZones} active`} trendDir="neutral" />
        <StatCard
          icon={<AgentsIcon     className="w-5 h-5" />}
          label="Total Agents"      value={String(MOCK_AGENTS.length)}
          trend={`${MOCK_AGENTS.filter(a => a.status === 'active').length} active`} trendDir="neutral" />
        <StatCard
          icon={<CustomersIcon  className="w-5 h-5" />}
          label="Total Customers"   value={String(MOCK_CUSTOMERS.length)}
          trend={`${MOCK_CUSTOMERS.filter(c => c.status === 'active').length} active`} trendDir="neutral" />
        <StatCard
          icon={<WalletIcon     className="w-5 h-5" />}
          label="Monthly Volume"    value={formatCurrency(totalVolume)}
          trend="Combined all zones" trendDir="neutral" />
      </div>

      {/* Zone cards grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {zones.map(z => <ZoneCard key={z.zone} zone={z} />)}
      </div>

      <AddZoneModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
    </>
  );
}
