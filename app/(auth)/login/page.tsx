'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  SusuLogoIcon, EmailIcon, EyeIcon, EyeOffIcon, WarningIcon, CheckIcon,
} from '@/components/icons/Icons';
import { Button } from '@/components/ui/Button';
import { mockLogin, getRedirectPath } from '@/lib/auth';

const DEMO_CREDS = [
  { role: 'Admin',    email: 'admin@xyz.com',    ringColor: 'ring-[#1A56DB]',   bg: 'bg-[#EBF2FF]', text: 'text-[#1A56DB]' },
  { role: 'Agent',    email: 'agent@xyz.com',    ringColor: 'ring-amber-400',   bg: 'bg-amber-50',  text: 'text-amber-700' },
  { role: 'Customer', email: 'customer@xyz.com', ringColor: 'ring-emerald-400', bg: 'bg-emerald-50',text: 'text-emerald-700' },
];

const FEATURES = [
  'Secure daily collection tracking',
  'Real-time contribution history',
  'Automated payout scheduling',
];

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

function FieldInput({
  label, type = 'text', value, onChange, placeholder, icon, rightEl, required,
}: {
  label: string; type?: string; value: string;
  onChange: (v: string) => void; placeholder?: string;
  icon?: React.ReactNode; rightEl?: React.ReactNode; required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-[#334155] block">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={`w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#0F172A] placeholder:text-[#CBD5E1] py-3.5 transition-all focus:outline-none focus:bg-white focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15 ${icon ? 'pl-10' : 'pl-4'} ${rightEl ? 'pr-11' : 'pr-4'}`}
        />
        {rightEl && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">{rightEl}</span>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setTimeout(() => {
      const user = mockLogin(email, password);
      if (!user) {
        setError('No account found with those credentials.');
      } else {
        router.push(getRedirectPath(user.role));
      }
      setLoading(false);
    }, 650);
  }

  return (
    <div className="min-h-screen flex">

      {/* ── Left panel ───────────────────────────────────────────────────── */}
      <div className="relative hidden lg:flex w-1/2 flex-col justify-between bg-gradient-to-br from-[#1239A5] via-[#1A56DB] to-[#0EA5E9] p-12 overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute right-32 bottom-40 w-40 h-40 rounded-full bg-white/[0.03]" />

        <div className="relative flex items-center gap-3">
          <SusuLogoIcon className="w-10 h-10 text-white" />
          <div>
            <p className="font-display font-bold text-white text-xl leading-tight">XYZ Susu</p>
            <p className="text-white/50 text-[10px] font-medium uppercase tracking-[0.2em]">Limited</p>
          </div>
        </div>

        <div className="relative">
          <p className="text-white/50 text-sm font-semibold uppercase tracking-widest mb-4">
            Trusted since 2022
          </p>
          <h1 className="font-display font-bold text-5xl text-white leading-[1.1] mb-5">
            Your Trusted<br />Savings<br />Partner
          </h1>
          <p className="text-white/65 text-base mb-10 max-w-xs leading-relaxed">
            Empowering communities through transparent susu savings and financial management.
          </p>
          <ul className="space-y-3.5">
            {FEATURES.map(f => (
              <li key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <CheckIcon className="w-3 h-3 text-white" />
                </div>
                <span className="text-white/75 text-sm">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-white/30 text-xs">© 2025 XYZ Susu Limited. All rights reserved.</p>
      </div>

      {/* ── Right panel ──────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center bg-[#F8FAFC] px-5 py-12">
        <div className="w-full max-w-[420px]">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2.5 mb-8">
            <SusuLogoIcon className="w-9 h-9 text-[#1A56DB]" />
            <div>
              <p className="font-display font-bold text-[#0F172A] text-lg leading-tight">XYZ Susu</p>
              <p className="text-[#1A56DB] text-[10px] font-medium uppercase tracking-[0.18em]">Limited</p>
            </div>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-[#F1F5F9] p-8">

            <div className="mb-7">
              <h2 className="font-display font-bold text-2xl text-[#0F172A] tracking-tight">
                Welcome back
              </h2>
              <p className="text-sm text-[#94A3B8] mt-1">Sign in to your XYZ Susu account</p>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-5">
                <WarningIcon className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <FieldInput
                label="Email address"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
                icon={<EmailIcon className="w-4 h-4" />}
                required
              />

              <div className="space-y-1">
                <FieldInput
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={setPassword}
                  placeholder="Enter your password"
                  required
                  rightEl={
                    <button
                      type="button"
                      onClick={() => setShowPassword(v => !v)}
                      className="text-[#94A3B8] hover:text-[#475569] transition-colors"
                    >
                      {showPassword
                        ? <EyeOffIcon className="w-4 h-4" />
                        : <EyeIcon    className="w-4 h-4" />}
                    </button>
                  }
                />
                <div className="flex justify-end pt-0.5">
                  <button
                    type="button"
                    onClick={() => router.push('/forgot')}
                    className="text-xs text-[#1A56DB] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full !rounded-xl"
                disabled={loading}
                icon={loading ? <Spinner /> : undefined}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </Button>
            </form>

            {/* Demo credentials */}
            <div className="mt-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-[#F1F5F9]" />
                <span className="text-[11px] text-[#CBD5E1] font-medium uppercase tracking-widest">
                  try a demo account
                </span>
                <div className="flex-1 h-px bg-[#F1F5F9]" />
              </div>

              <div className="space-y-2">
                {DEMO_CREDS.map(d => (
                  <button
                    key={d.email}
                    type="button"
                    onPointerDown={e => e.preventDefault()}
                    onClick={() => { setEmail(d.email); setPassword('demo'); setError(null); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border-2 transition-all hover:shadow-sm text-left ${
                      email === d.email
                        ? `${d.ringColor} border-current bg-white`
                        : 'border-transparent bg-[#F8FAFC] hover:bg-white hover:border-[#E2E8F0]'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${d.bg} ${d.text} font-display font-bold text-xs`}>
                      {d.role[0]}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs font-semibold ${d.text}`}>{d.role}</p>
                      <p className="text-[11px] text-[#94A3B8] font-mono truncate">{d.email}</p>
                    </div>
                    {email === d.email && (
                      <div className={`ml-auto w-4 h-4 rounded-full flex items-center justify-center ${d.bg}`}>
                        <CheckIcon className={`w-2.5 h-2.5 ${d.text}`} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#CBD5E1] text-center mt-2">
                Click any row to fill credentials — any password works
              </p>
            </div>

          </div>

          <p className="text-center text-[11px] text-[#CBD5E1] mt-5">
            © 2025 XYZ Susu Limited
          </p>
        </div>
      </div>

    </div>
  );
}
