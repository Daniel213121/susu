'use client';
import { useState } from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }       from '@/components/ui/Button';
import { Input }        from '@/components/ui/Input';
import { Select }       from '@/components/ui/Select';
import { Toggle }       from '@/components/ui/Toggle';
import { Badge }        from '@/components/ui/Badge';
import {
  SettingsIcon, CheckIcon, CloseIcon, PlusIcon,
  EyeIcon, EyeOffIcon, DownloadIcon, DeviceIcon, PhoneIcon,
} from '@/components/icons/Icons';

type Tab = 'company' | 'cycle' | 'security';

const TABS: { id: Tab; label: string }[] = [
  { id: 'company',  label: 'Company Info' },
  { id: 'cycle',    label: 'Susu Cycle'   },
  { id: 'security', label: 'Security'     },
];

// ── Company Info tab ──────────────────────────────────────────────────────────

function CompanyTab() {
  const [form, setForm] = useState({
    name:    'XYZ Susu Limited',
    email:   'info@xyzsusu.com',
    phone:   '030-000-0000',
    address: '14 Ring Road Central',
    city:    'Accra',
    website: 'www.xyzsusu.com',
  });
  const [saved, setSaved] = useState(false);

  function set(k: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm(f => ({ ...f, [k]: e.target.value }));
      setSaved(false);
    };
  }

  return (
    <div className="space-y-6">
      {/* Logo upload */}
      <div>
        <p className="text-sm font-medium text-[#334155] mb-1.5">Company Logo</p>
        <label className="flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-[#E2E8F0] rounded-xl cursor-pointer hover:border-[#1A56DB] hover:bg-[#EBF2FF]/30 transition-all group">
          <input type="file" className="hidden" accept="image/*" />
          <div className="w-12 h-12 rounded-full bg-[#F1F5F9] group-hover:bg-[#EBF2FF] flex items-center justify-center transition-colors">
            <DownloadIcon className="w-5 h-5 text-[#94A3B8] group-hover:text-[#1A56DB] transition-colors" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-[#334155]">Click to upload logo</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">PNG, JPG up to 2 MB</p>
          </div>
        </label>
      </div>

      {/* 2-col form grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Company Name"    value={form.name}    onChange={set('name')}    required />
        <Input label="Email Address"   value={form.email}   onChange={set('email')}   type="email" required />
        <Input label="Phone Number"    value={form.phone}   onChange={set('phone')} />
        <Input label="Website"         value={form.website} onChange={set('website')} />
        <Input label="Street Address"  value={form.address} onChange={set('address')} className="sm:col-span-2" />
        <Input label="City / Region"   value={form.city}    onChange={set('city')} />
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        {saved && (
          <span className="text-sm text-emerald-600 flex items-center gap-1.5">
            <CheckIcon className="w-4 h-4" /> Saved
          </span>
        )}
        <Button onClick={() => setSaved(true)} icon={<SettingsIcon className="w-4 h-4" />}>
          Save Changes
        </Button>
      </div>
    </div>
  );
}

// ── Susu Cycle tab ────────────────────────────────────────────────────────────

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const DURATION_OPTIONS  = ['Weekly', 'Bi-weekly', 'Monthly'];
const PAYOUT_OPTIONS    = ['Mobile Money', 'Cash', 'Bank Transfer'];
const SCHEDULE_OPTIONS  = ['Last day of cycle', 'First day of next cycle', 'Custom date'];

function CycleTab() {
  const [duration,       setDuration]       = useState('Weekly');
  const [tiers,          setTiers]          = useState(['50', '100', '200', '500']);
  const [newTier,        setNewTier]        = useState('');
  const [collectionDays, setCollectionDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [payoutMethod,   setPayoutMethod]   = useState('Mobile Money');
  const [payoutSchedule, setPayoutSchedule] = useState('Last day of cycle');
  const [saved, setSaved] = useState(false);

  function addTier() {
    const v = newTier.trim();
    if (v && !tiers.includes(v)) { setTiers(t => [...t, v].sort((a, b) => Number(a) - Number(b))); setSaved(false); }
    setNewTier('');
  }

  function toggleDay(d: string) {
    setCollectionDays(prev =>
      prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
    );
    setSaved(false);
  }

  return (
    <div className="space-y-6">
      <Select label="Cycle Duration" value={duration} onChange={e => { setDuration(e.target.value); setSaved(false); }} options={DURATION_OPTIONS} className="sm:w-64" />

      {/* Contribution tiers */}
      <div>
        <p className="text-sm font-medium text-[#334155] mb-2">Contribution Tiers (GH₵)</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {tiers.map(t => (
            <div key={t} className="inline-flex items-center gap-1.5 bg-[#EBF2FF] text-[#1A56DB] px-3 py-1 rounded-full text-sm font-medium">
              GH₵ {t}
              <button type="button" onClick={() => { setTiers(p => p.filter(x => x !== t)); setSaved(false); }}
                className="text-[#1A56DB]/60 hover:text-[#EF4444] transition-colors">
                <CloseIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <Input
            placeholder="e.g. 250"
            type="number"
            value={newTier}
            onChange={e => setNewTier(e.target.value)}
            className="w-40"
            onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); addTier(); } }}
          />
          <Button variant="secondary" size="sm" icon={<PlusIcon className="w-3.5 h-3.5" />} onClick={addTier}>
            Add Tier
          </Button>
        </div>
      </div>

      {/* Collection days */}
      <div>
        <p className="text-sm font-medium text-[#334155] mb-2">Collection Days</p>
        <div className="flex flex-wrap gap-2">
          {DAYS.map(d => (
            <button
              key={d}
              type="button"
              onClick={() => toggleDay(d)}
              className={`w-12 h-10 rounded-xl text-sm font-medium transition-all ${
                collectionDays.includes(d)
                  ? 'bg-[#1A56DB] text-white shadow-sm'
                  : 'bg-[#F1F5F9] text-[#94A3B8] hover:bg-[#E2E8F0]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Select label="Payout Method"   value={payoutMethod}   onChange={e => { setPayoutMethod(e.target.value);   setSaved(false); }} options={PAYOUT_OPTIONS} />
        <Select label="Payout Schedule" value={payoutSchedule} onChange={e => { setPayoutSchedule(e.target.value); setSaved(false); }} options={SCHEDULE_OPTIONS} />
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        {saved && <span className="text-sm text-emerald-600 flex items-center gap-1.5"><CheckIcon className="w-4 h-4" /> Saved</span>}
        <Button onClick={() => setSaved(true)} icon={<SettingsIcon className="w-4 h-4" />}>Save Changes</Button>
      </div>
    </div>
  );
}

// ── Security tab ──────────────────────────────────────────────────────────────

const MOCK_SESSIONS = [
  { id: 'S1', device: 'Chrome on Windows 11',  lastSeen: '2 minutes ago',  location: 'Accra, Ghana', current: true  },
  { id: 'S2', device: 'Safari on iPhone 15',   lastSeen: '2 hours ago',    location: 'Accra, Ghana', current: false },
  { id: 'S3', device: 'Firefox on macOS',      lastSeen: 'Yesterday',      location: 'Accra, Ghana', current: false },
];

function SecurityTab() {
  const [current,  setCurrent]  = useState('');
  const [newPwd,   setNewPwd]   = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [showCur,  setShowCur]  = useState(false);
  const [showNew,  setShowNew]  = useState(false);
  const [twoFA,    setTwoFA]    = useState(false);
  const [sessions, setSessions] = useState(MOCK_SESSIONS);
  const [pwdSaved, setPwdSaved] = useState(false);
  const [pwdError, setPwdError] = useState('');

  function handleChangePwd(e: { preventDefault(): void }) {
    e.preventDefault();
    if (newPwd !== confirm) { setPwdError('Passwords do not match.'); return; }
    if (newPwd.length < 8)  { setPwdError('New password must be at least 8 characters.'); return; }
    setPwdError('');
    setPwdSaved(true);
    setCurrent(''); setNewPwd(''); setConfirm('');
    setTimeout(() => setPwdSaved(false), 3000);
  }

  return (
    <div className="space-y-6">
      {/* Change password */}
      <Card padding={false}>
        <div className="px-5 py-4 border-b border-[#F1F5F9]">
          <CardHeader title="Change Password" className="mb-0" />
        </div>
        <form onSubmit={handleChangePwd} className="p-5 space-y-4">
          {pwdError && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{pwdError}</div>
          )}
          {pwdSaved && (
            <div className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 flex items-center gap-2">
              <CheckIcon className="w-4 h-4" /> Password updated successfully.
            </div>
          )}
          <Input
            label="Current password"
            type={showCur ? 'text' : 'password'}
            value={current}
            onChange={e => setCurrent(e.target.value)}
            placeholder="••••••••"
            required
            rightEl={
              <button type="button" onClick={() => setShowCur(v => !v)} className="text-[#94A3B8] hover:text-[#475569] p-1">
                {showCur ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
              </button>
            }
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="New password"
              type={showNew ? 'text' : 'password'}
              value={newPwd}
              onChange={e => setNewPwd(e.target.value)}
              placeholder="Min. 8 characters"
              required
              rightEl={
                <button type="button" onClick={() => setShowNew(v => !v)} className="text-[#94A3B8] hover:text-[#475569] p-1">
                  {showNew ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                </button>
              }
            />
            <Input
              label="Confirm new password"
              type="password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              placeholder="Repeat new password"
              required
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit">Update Password</Button>
          </div>
        </form>
      </Card>

      {/* 2FA */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-[#0F172A] text-sm">Two-Factor Authentication</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Require a verification code on each login
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {twoFA && <Badge status="active">Enabled</Badge>}
            <Toggle on={twoFA} onChange={() => setTwoFA(v => !v)} />
          </div>
        </div>
      </Card>

      {/* Active sessions */}
      <Card padding={false}>
        <div className="px-5 py-4 border-b border-[#F1F5F9] flex items-center justify-between">
          <div>
            <p className="font-display font-semibold text-[#0F172A] text-base">Active Sessions</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">{sessions.length} session{sessions.length !== 1 ? 's' : ''} active</p>
          </div>
          {sessions.filter(s => !s.current).length > 0 && (
            <Button
              variant="danger-ghost"
              size="sm"
              onClick={() => setSessions(s => s.filter(x => x.current))}
            >
              Revoke All Others
            </Button>
          )}
        </div>
        <div className="divide-y divide-[#F1F5F9]">
          {sessions.map(s => (
            <div key={s.id} className="flex items-center gap-4 px-5 py-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#F1F5F9] flex items-center justify-center flex-shrink-0">
                {s.device.toLowerCase().includes('iphone') || s.device.toLowerCase().includes('android')
                  ? <PhoneIcon  className="w-4 h-4 text-[#94A3B8]" />
                  : <DeviceIcon className="w-4 h-4 text-[#94A3B8]" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0F172A]">{s.device}</p>
                <p className="text-xs text-[#94A3B8]">{s.location} · {s.lastSeen}</p>
              </div>
              {s.current
                ? <Badge status="active">Current</Badge>
                : (
                  <Button
                    variant="danger-ghost"
                    size="sm"
                    onClick={() => setSessions(prev => prev.filter(x => x.id !== s.id))}
                  >
                    Revoke
                  </Button>
                )
              }
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<Tab>('company');

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your XYZ Susu platform configuration" />

      {/* Tab bar */}
      <div className="flex gap-1 p-1 bg-[#F1F5F9] rounded-xl w-fit mb-6">
        {TABS.map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-150 ${
              activeTab === tab.id
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#94A3B8] hover:text-[#475569]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-2xl">
        {activeTab === 'company'  && <Card><CompanyTab /></Card>}
        {activeTab === 'cycle'    && <Card><CycleTab /></Card>}
        {activeTab === 'security' && <SecurityTab />}
      </div>
    </>
  );
}
