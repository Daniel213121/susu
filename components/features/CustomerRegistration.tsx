'use client';
import { useState }   from 'react';
import { Modal }      from '@/components/ui/Modal';
import { Button }     from '@/components/ui/Button';
import { Input }      from '@/components/ui/Input';
import { Textarea }   from '@/components/ui/Textarea';
import { Select }     from '@/components/ui/Select';
import { Avatar }     from '@/components/ui/Avatar';
import {
  CheckIcon, ChevronRightIcon, ChevronLeftIcon, WarningIcon,
  EyeIcon, EyeOffIcon,
} from '@/components/icons/Icons';
import { MOCK_AGENTS } from '@/lib/data';
import { formatCurrency, formatShortDate, cn } from '@/lib/utils';

// ── Constants ─────────────────────────────────────────────────────────────────

const ZONE_OPTIONS = [
  'Lapaz', 'Newtown', 'Dansoman', 'Achimota', 'Madina', 'Spintex',
];

const TIER_OPTIONS = [
  { value: '50',  label: 'GH₵ 50'  },
  { value: '100', label: 'GH₵ 100' },
  { value: '200', label: 'GH₵ 200' },
  { value: '300', label: 'GH₵ 300' },
  { value: '500', label: 'GH₵ 500' },
];

// ── Types ─────────────────────────────────────────────────────────────────────

type Agent = {
  id: string; name: string; phone: string; zone: string;
  totalCustomers: number; status: string;
};

type Props = {
  isOpen:   boolean;
  onClose:  () => void;
  mode?:    'admin' | 'agent';
  agent?:   Agent;
};

type FormState = {
  name: string; phone: string; email: string;
  password: string; confirmPassword: string;
  address: string; zone: string;
  monthly: string; cycle: string; joinDate: string; agentId: string;
};

// ── Sub-components ────────────────────────────────────────────────────────────

export function Stepper({ step, labels }: { step: number; labels: string[] }) {
  return (
    <div className="flex items-center mb-6">
      {labels.map((label, i) => {
        const n      = i + 1;
        const done   = step > n;
        const active = step === n;
        return (
          <div key={n} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold font-display transition-colors',
                done   ? 'bg-[#10B981] text-white'    :
                active ? 'bg-[#1A56DB] text-white'    :
                         'bg-[#F1F5F9] text-[#94A3B8]',
              )}>
                {done ? <CheckIcon className="w-4 h-4" /> : n}
              </div>
              <span className={cn(
                'text-sm font-medium hidden sm:block',
                active ? 'text-[#0F172A]' : 'text-[#94A3B8]',
              )}>
                {label}
              </span>
            </div>
            {i < labels.length - 1 && (
              <div className={cn(
                'flex-1 h-0.5 mx-2 rounded-full',
                step > n ? 'bg-[#10B981]' : 'bg-[#E2E8F0]',
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ReviewRow({ label, value, missing }: { label: string; value: string; missing?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[#F1F5F9] last:border-0">
      <span className="text-sm text-[#94A3B8]">{label}</span>
      <span className={cn('text-sm font-medium', missing ? 'text-[#94A3B8] italic' : 'text-[#0F172A]')}>
        {value || 'Not provided'}
      </span>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function CustomerRegistration({ isOpen, onClose, mode = 'admin', agent }: Props) {
  const blank: FormState = {
    name: '', phone: '', email: '',
    password: '', confirmPassword: '',
    address: '',
    zone:    mode === 'agent' && agent ? agent.zone : '',
    monthly: '100', cycle: 'Daily', joinDate: '2025-05-29',
    agentId: mode === 'agent' && agent ? agent.id : '',
  };

  const [step,    setStep]    = useState(1);
  const [form,    setForm]    = useState<FormState>(blank);
  const [done,    setDone]    = useState(false);
  const [touched, setTouched] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [showCfm, setShowCfm] = useState(false);

  const set = (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [k]: e.target.value }));

  const assignedAgent = MOCK_AGENTS.find(a => a.id === form.agentId);
  const labels        = ['Personal', 'Plan & Agent', 'Review'];
  const newId         = 'C11';

  const step1Valid =
    form.name.trim()    !== '' &&
    form.phone.trim()   !== '' &&
    form.zone           !== '' &&
    form.email.trim()   !== '' &&
    form.password.length >= 6  &&
    form.password === form.confirmPassword;

  const step2Valid =
    form.monthly !== '' && (mode === 'agent' || form.agentId !== '');

  const reset = () => { setStep(1); setForm(blank); setDone(false); setTouched(false); };
  const close = () => { reset(); onClose(); };

  const next = () => {
    setTouched(true);
    if (step === 1 && !step1Valid) return;
    if (step === 2 && !step2Valid) return;
    setTouched(false);
    setStep(s => Math.min(3, s + 1));
  };

  const back    = () => { setTouched(false); setStep(s => Math.max(1, s - 1)); };
  const confirm = () => setDone(true);

  // ── Footer ──

  const footer = done ? (
    <>
      <Button variant="secondary" onClick={reset}>Add Another</Button>
      <Button onClick={close}>Done</Button>
    </>
  ) : step === 1 ? (
    <>
      <Button variant="secondary" onClick={close}>Cancel</Button>
      <Button onClick={next} icon={<ChevronRightIcon className="w-4 h-4" />}>Continue</Button>
    </>
  ) : step === 2 ? (
    <>
      <Button variant="ghost" onClick={back} icon={<ChevronLeftIcon className="w-4 h-4" />}>Back</Button>
      <Button onClick={next} icon={<ChevronRightIcon className="w-4 h-4" />}>Review</Button>
    </>
  ) : (
    <>
      <Button variant="ghost" onClick={back} icon={<ChevronLeftIcon className="w-4 h-4" />}>Back</Button>
      <Button variant="success" onClick={confirm} icon={<CheckIcon className="w-4 h-4" />}>Create Account</Button>
    </>
  );

  return (
    <Modal isOpen={isOpen} onClose={close} title={done ? 'Account Created' : 'New Customer Account'} size="lg" footer={footer}>

      {/* ── Done / Success ── */}
      {done && (
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in">
            <CheckIcon className="w-10 h-10 text-white" />
          </div>
          <p className="font-display text-2xl font-bold text-[#0F172A]">Account created!</p>
          <p className="text-[#475569] mt-1">{form.name} is now a registered member.</p>

          <div className="bg-[#F8FAFC] rounded-xl p-4 mt-5 max-w-sm mx-auto text-left grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-[#94A3B8]">Customer ID</p>
              <p className="text-sm font-mono font-semibold text-[#0F172A]">{newId}</p>
            </div>
            <div>
              <p className="text-xs text-[#94A3B8]">Monthly Plan</p>
              <p className="text-sm font-mono font-semibold text-[#0F172A]">{formatCurrency(Number(form.monthly))}</p>
            </div>
            <div>
              <p className="text-xs text-[#94A3B8]">Zone</p>
              <p className="text-sm font-medium text-[#0F172A]">{form.zone}</p>
            </div>
            <div>
              <p className="text-xs text-[#94A3B8]">Field Agent</p>
              <p className="text-sm font-medium text-[#0F172A]">
                {mode === 'agent' && agent ? agent.name : assignedAgent?.name}
              </p>
            </div>
          </div>

          {mode === 'agent' && (
            <p className="text-xs text-[#94A3B8] mt-4">The customer has been added to your collection list.</p>
          )}
        </div>
      )}

      {/* ── Wizard steps ── */}
      {!done && (
        <>
          <Stepper step={step} labels={labels} />

          {/* ── Step 1: Personal ── */}
          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-4 animate-fade-in-up">
              <Input
                label="Full Name"
                required
                value={form.name}
                onChange={set('name')}
                placeholder="e.g. Kwame Asante"
              />
              <Input
                label="Phone Number"
                required
                value={form.phone}
                onChange={set('phone')}
                placeholder="0201-000-000"
              />
              <Input
                label="Email Address"
                type="email"
                required
                value={form.email}
                onChange={set('email')}
                placeholder="customer@gmail.com"
              />
              <Select
                label="Zone"
                required
                value={form.zone || ''}
                onChange={set('zone')}
                options={[
                  { value: '', label: 'Select a zone…' },
                  ...ZONE_OPTIONS,
                ]}
              />
              <Input
                label="Password"
                type={showPwd ? 'text' : 'password'}
                required
                value={form.password}
                onChange={set('password')}
                placeholder="Min. 6 characters"
                rightEl={
                  <button type="button" onClick={() => setShowPwd(v => !v)}
                    className="text-[#94A3B8] hover:text-[#475569] transition-colors p-1">
                    {showPwd ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                  </button>
                }
              />
              <Input
                label="Confirm Password"
                type={showCfm ? 'text' : 'password'}
                required
                value={form.confirmPassword}
                onChange={set('confirmPassword')}
                placeholder="Repeat password"
                rightEl={
                  <button type="button" onClick={() => setShowCfm(v => !v)}
                    className="text-[#94A3B8] hover:text-[#475569] transition-colors p-1">
                    {showCfm ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                  </button>
                }
              />
              <Textarea
                className="sm:col-span-2"
                label="Residential Address"
                value={form.address}
                onChange={set('address')}
                placeholder="e.g. 12 Osu Badu Street, Accra"
                rows={2}
              />

              {touched && !step1Valid && (
                <p className="sm:col-span-2 text-sm text-[#EF4444] flex items-center gap-1.5">
                  <WarningIcon className="w-4 h-4" />
                  {form.password.length > 0 && form.password !== form.confirmPassword
                    ? 'Passwords do not match.'
                    : form.password.length > 0 && form.password.length < 6
                    ? 'Password must be at least 6 characters.'
                    : 'Please fill in name, phone, zone, email and password to continue.'}
                </p>
              )}
            </div>
          )}

          {/* ── Step 2: Plan & Agent ── */}
          {step === 2 && (
            <div className="space-y-5 animate-fade-in-up">
              <div className="grid sm:grid-cols-3 gap-4">
                <Select
                  label="Monthly Contribution"
                  required
                  value={form.monthly}
                  onChange={set('monthly')}
                  options={TIER_OPTIONS}
                />
                <Select
                  label="Cycle"
                  value={form.cycle}
                  onChange={set('cycle')}
                  options={['Daily', 'Weekly', 'Monthly']}
                />
                <Input
                  label="Join Date"
                  type="date"
                  value={form.joinDate}
                  onChange={set('joinDate')}
                />
              </div>

              <div>
                <p className="text-sm font-medium text-[#334155] mb-2">
                  Assign Field Agent
                  {mode === 'admin' && <span className="text-[#EF4444]"> *</span>}
                </p>

                {mode === 'agent' && agent ? (
                  <div className="flex items-center gap-3 bg-[#EBF2FF] border border-[#1A56DB]/20 rounded-xl p-4">
                    <Avatar name={agent.name} role="agent" size="md" />
                    <div className="flex-1">
                      <p className="font-display font-semibold text-[#0F172A]">
                        {agent.name}
                        <span className="text-xs font-normal text-[#1A56DB]"> (You)</span>
                      </p>
                      <p className="text-xs text-[#94A3B8]" suppressHydrationWarning>
                        {agent.zone} Zone · {agent.phone}
                      </p>
                    </div>
                    <span className="text-xs text-[#94A3B8]">Auto-assigned</span>
                  </div>
                ) : (
                  <>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {MOCK_AGENTS.filter(a => a.status === 'active').map(a => {
                        const sel = form.agentId === a.id;
                        return (
                          <button
                            key={a.id}
                            type="button"
                            onPointerDown={e => e.preventDefault()}
                            onClick={() => setForm(p => ({ ...p, agentId: a.id }))}
                            className={cn(
                              'flex items-center gap-3 p-3 rounded-xl border text-left transition',
                              sel
                                ? 'bg-[#EBF2FF] border-[#1A56DB]'
                                : 'bg-white border-[#E2E8F0] hover:border-[#1A56DB]/50',
                            )}
                          >
                            <Avatar name={a.name} role="agent" size="sm" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[#0F172A] truncate">{a.name}</p>
                              <p className="text-xs text-[#94A3B8]">{a.zone} · {a.totalCustomers} customers</p>
                            </div>
                            {sel
                              ? <CheckIcon className="w-5 h-5 text-[#1A56DB]" />
                              : <span className="w-5 h-5 rounded-full border-2 border-[#E2E8F0] flex-shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                    {touched && !form.agentId && (
                      <p className="text-sm text-[#EF4444] flex items-center gap-1.5 mt-2">
                        <WarningIcon className="w-4 h-4" />
                        You must assign this customer to an agent.
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* ── Step 3: Review ── */}
          {step === 3 && (
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-3 mb-4">
                <Avatar name={form.name || 'New Customer'} role="customer" size="lg" />
                <div>
                  <p className="font-display font-bold text-xl text-[#0F172A]">
                    {form.name || 'New Customer'}
                  </p>
                  <p className="text-sm text-[#94A3B8]">
                    {form.zone} · Joining {formatShortDate(form.joinDate)}
                  </p>
                </div>
              </div>

              <div className="bg-[#F8FAFC] rounded-xl p-4">
                <ReviewRow label="Phone"                value={form.phone} />
                <ReviewRow label="Email"                value={form.email} />
                <ReviewRow label="Password"             value="••••••" />
                <ReviewRow label="Address"              value={form.address} missing={!form.address} />
                <ReviewRow label="Zone"                 value={form.zone} />
                <ReviewRow label="Monthly Contribution" value={formatCurrency(Number(form.monthly))} />
                <ReviewRow label="Cycle"                value={form.cycle} />
                <ReviewRow
                  label="Field Agent"
                  value={
                    (mode === 'agent' && agent ? agent.name : assignedAgent?.name ?? '') +
                    (mode === 'agent' ? ' (You)' : '')
                  }
                />
              </div>

              <p className="text-xs text-[#94A3B8] mt-3">
                Review the details above. Click{' '}
                <span className="font-medium text-[#475569]">Create Account</span>
                {' '}to register this customer.
              </p>
            </div>
          )}
        </>
      )}

    </Modal>
  );
}
