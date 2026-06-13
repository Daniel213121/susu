'use client';
import { useState }     from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }       from '@/components/ui/Button';
import { Input }        from '@/components/ui/Input';
import { Badge }        from '@/components/ui/Badge';
import { Avatar }       from '@/components/ui/Avatar';
import { Toggle }       from '@/components/ui/Toggle';
import {
  EditIcon, CheckIcon, PhoneIcon, EmailIcon, LocationIcon, CalendarIcon,
  WalletIcon, ContributionsIcon, EyeIcon, EyeOffIcon,
} from '@/components/icons/Icons';
import { MOCK_CUSTOMERS, MOCK_AGENTS } from '@/lib/data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

const CUSTOMER = MOCK_CUSTOMERS[0];
const AGENT    = MOCK_AGENTS[0];

function PasswordCard() {
  const [current, setCurrent] = useState('');
  const [newPwd,  setNewPwd]  = useState('');
  const [confirm, setConfirm] = useState('');
  const [showCur, setShowCur] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    if (newPwd !== confirm) { setError('Passwords do not match.'); return; }
    if (newPwd.length < 8)  { setError('Min. 8 characters required.'); return; }
    setError(''); setSuccess(true);
    setCurrent(''); setNewPwd(''); setConfirm('');
    setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <Card>
      <CardHeader title="Change Password" />
      <form onSubmit={handleSubmit} className="space-y-4">
        {error   && <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</div>}
        {success && <div className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 flex items-center gap-2"><CheckIcon className="w-4 h-4" />Password updated.</div>}
        <Input label="Current password" type={showCur ? 'text' : 'password'} value={current}
          onChange={e => setCurrent(e.target.value)} placeholder="••••••••" required
          rightEl={<button type="button" onClick={() => setShowCur(v => !v)} className="text-[#94A3B8] hover:text-[#475569] p-1">{showCur ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}</button>} />
        <Input label="New password" type={showNew ? 'text' : 'password'} value={newPwd}
          onChange={e => setNewPwd(e.target.value)} placeholder="Min. 8 characters" required
          rightEl={<button type="button" onClick={() => setShowNew(v => !v)} className="text-[#94A3B8] hover:text-[#475569] p-1">{showNew ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}</button>} />
        <Input label="Confirm password" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat new password" required />
        <div className="flex justify-end"><Button type="submit">Update Password</Button></div>
      </form>
    </Card>
  );
}

export default function CustomerProfile() {
  const [editMode, setEditMode] = useState(false);
  const [name,     setName]     = useState(CUSTOMER.name);
  const [phone,    setPhone]    = useState(CUSTOMER.phone);
  const [saved,    setSaved]    = useState(false);
  const [twoFA,    setTwoFA]    = useState(false);

  function save() { setEditMode(false); setSaved(true); setTimeout(() => setSaved(false), 3000); }

  return (
    <>
      <PageHeader title="My Profile" subtitle="Manage your account details" />

      <div className="grid lg:grid-cols-3 gap-5">
        {/* ── Profile card ── */}
        <div className="space-y-4">
          <Card>
            <div className="flex flex-col items-center text-center py-2">
              <Avatar name={name} role="customer" size="lg" className="mb-3" />
              <p className="font-display font-bold text-lg text-[#0F172A]">{name}</p>
              <p className="text-sm text-[#94A3B8] capitalize">{CUSTOMER.frequency} contributor</p>
              <div className="mt-2"><Badge status={CUSTOMER.status} dot /></div>
            </div>

            <div className="grid grid-cols-2 gap-2 my-4">
              {[
                { icon: <WalletIcon        className="w-3.5 h-3.5" />, label: 'Balance',        value: formatCurrency(CUSTOMER.balance) },
                { icon: <ContributionsIcon className="w-3.5 h-3.5" />, label: 'Contributions',  value: String(CUSTOMER.totalContributions) },
              ].map(s => (
                <div key={s.label} className="bg-[#F8FAFC] rounded-xl p-2.5 text-center">
                  <span className="text-[#94A3B8]">{s.icon}</span>
                  <p className="font-bold text-sm text-[#0F172A] mt-1">{s.value}</p>
                  <p className="text-[10px] text-[#94A3B8]">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-[#F1F5F9] pt-4">
              {[
                { icon: <PhoneIcon    className="w-3.5 h-3.5" />, value: CUSTOMER.phone },
                { icon: <LocationIcon className="w-3.5 h-3.5" />, value: CUSTOMER.zone  },
                { icon: <CalendarIcon className="w-3.5 h-3.5" />, value: `Joined ${formatShortDate(CUSTOMER.joinDate)}` },
              ].map((r, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-[#475569]">
                  <span className="text-[#94A3B8]">{r.icon}</span>
                  <span suppressHydrationWarning>{r.value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Agent link */}
          <Card>
            <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-3">My Agent</p>
            <div className="flex items-center gap-2.5">
              <Avatar name={AGENT.name} role="agent" size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F172A] truncate">{AGENT.name}</p>
                <p className="text-xs text-[#94A3B8]">{AGENT.zone}</p>
              </div>
            </div>
            <div className="mt-3 text-xs text-[#94A3B8] flex items-center gap-1.5">
              <PhoneIcon className="w-3 h-3" /><span suppressHydrationWarning>{AGENT.phone}</span>
            </div>
          </Card>

          {/* 2FA */}
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Two-Factor Auth</p>
                <p className="text-xs text-[#94A3B8] mt-0.5">Extra login security</p>
              </div>
              <Toggle on={twoFA} onChange={() => setTwoFA(v => !v)} />
            </div>
          </Card>
        </div>

        {/* ── Edit form + password ── */}
        <div className="lg:col-span-2 space-y-5">
          <Card>
            <div className="flex items-center justify-between mb-5">
              <CardHeader title="Personal Information" className="mb-0" />
              {!editMode ? (
                <Button variant="ghost" size="sm" icon={<EditIcon className="w-4 h-4" />} onClick={() => setEditMode(true)}>Edit</Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setEditMode(false)}>Cancel</Button>
                  <Button variant="success" size="sm" icon={<CheckIcon className="w-3.5 h-3.5" />} onClick={save}>Save</Button>
                </div>
              )}
            </div>

            {saved && (
              <div className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
                <CheckIcon className="w-4 h-4" />Profile updated.
              </div>
            )}

            {editMode ? (
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Full name"     value={name}  onChange={e => setName(e.target.value)} />
                <Input label="Phone number"  value={phone} onChange={e => setPhone(e.target.value)} />
                <div className="sm:col-span-2">
                  <p className="text-sm font-medium text-[#334155] mb-1.5">Zone</p>
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3.5 py-2.5 text-sm text-[#94A3B8]">{CUSTOMER.zone}</div>
                </div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full name',     value: name,    icon: <PhoneIcon    className="w-3.5 h-3.5 text-[#94A3B8]" /> },
                  { label: 'Phone number',  value: phone,   icon: <PhoneIcon    className="w-3.5 h-3.5 text-[#94A3B8]" /> },
                  { label: 'Zone',          value: CUSTOMER.zone,   icon: <LocationIcon className="w-3.5 h-3.5 text-[#94A3B8]" /> },
                  { label: 'Customer ID',   value: CUSTOMER.id,     icon: null },
                ].map(f => (
                  <div key={f.label} className="bg-[#F8FAFC] rounded-xl p-3.5">
                    <p className="text-xs text-[#94A3B8] uppercase tracking-wider mb-1">{f.label}</p>
                    <p className="text-sm font-medium text-[#0F172A]">{f.value}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <PasswordCard />
        </div>
      </div>
    </>
  );
}
