'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  SusuLogoIcon, EmailIcon, ChevronLeftIcon, CheckIcon, WarningIcon,
} from '@/components/icons/Icons';
import { Button } from '@/components/ui/Button';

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

export default function ForgotPage() {
  const [email,   setEmail]   = useState('');
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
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

            {/* ── Sent state ──────────────────────────────────────────── */}
            {sent ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckIcon className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>
                <h2 className="font-display font-bold text-2xl text-[#0F172A] tracking-tight mb-2">
                  Check your email
                </h2>
                <p className="text-sm text-[#94A3B8] mb-1">
                  We sent a password reset link to
                </p>
                <p className="text-sm font-semibold text-[#0F172A] font-mono mb-7 break-all">
                  {email}
                </p>
                <p className="text-xs text-[#94A3B8] mb-6">
                  Didn&apos;t receive it? Check your spam folder or{' '}
                  <button
                    type="button"
                    onPointerDown={e => e.preventDefault()}
                    onClick={() => setSent(false)}
                    className="text-[#1A56DB] hover:underline font-medium"
                  >
                    try a different address
                  </button>
                  .
                </p>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1A56DB] hover:bg-[#1239A5] text-white text-sm font-medium rounded-xl transition-colors"
                >
                  Back to Sign In
                </Link>
              </div>

            ) : (
              /* ── Form state ─────────────────────────────────────────── */
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 text-sm text-[#94A3B8] hover:text-[#475569] transition-colors mb-6"
                >
                  <ChevronLeftIcon className="w-4 h-4" />
                  Back to Sign In
                </Link>

                <div className="mb-7">
                  <h2 className="font-display font-bold text-2xl text-[#0F172A] tracking-tight">
                    Forgot password?
                  </h2>
                  <p className="text-sm text-[#94A3B8] mt-1">
                    Enter your email and we&apos;ll send you a reset link.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-[#334155] block">
                      Email address<span className="text-red-400 ml-0.5">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none">
                        <EmailIcon className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#0F172A] placeholder:text-[#CBD5E1] py-3.5 pl-10 pr-4 transition-all focus:outline-none focus:bg-white focus:border-[#1A56DB] focus:ring-2 focus:ring-[#1A56DB]/15"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full !rounded-xl"
                    disabled={loading}
                    icon={loading ? <Spinner /> : undefined}
                  >
                    {loading ? 'Sending…' : 'Send Reset Link'}
                  </Button>
                </form>

                <div className="mt-5 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-2.5">
                  <WarningIcon className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700 leading-relaxed">
                    This is a demo app — no real email will be sent.
                  </p>
                </div>
              </>
            )}

          </div>

          <p className="text-center text-[11px] text-[#CBD5E1] mt-5">
            © 2025 XYZ Susu Limited
          </p>
        </div>
      </div>

    </div>
  );
}
