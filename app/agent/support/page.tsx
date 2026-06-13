'use client';
import { useState } from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card }         from '@/components/ui/Card';
import {
  ChevronDownIcon, HelpIcon, PhoneIcon, EmailIcon,
} from '@/components/icons/Icons';
import { FAQ_BY_ROLE } from '@/lib/data';

// ── FAQ accordion ─────────────────────────────────────────────────────────────

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={`border-b border-[#F1F5F9] last:border-0 transition-colors ${open ? 'bg-[#F8FAFC]' : ''}`}>
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className={`text-sm font-medium ${open ? 'text-[#1A56DB]' : 'text-[#0F172A]'}`}>{q}</span>
        <ChevronDownIcon
          className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#1A56DB]' : 'text-[#94A3B8]'
          }`}
        />
      </button>
      {open && (
        <div className="px-5 pb-4">
          <p className="text-sm text-[#475569] leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

const CONTACT_ITEMS = [
  { icon: <PhoneIcon  className="w-5 h-5" />, label: 'Call Support',  value: '030-000-0001', sub: 'Mon – Fri, 8 AM – 5 PM' },
  { icon: <EmailIcon  className="w-5 h-5" />, label: 'Email Us',      value: 'support@xyzsusu.com', sub: 'Reply within 24 hours' },
];

export default function AgentSupport() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = FAQ_BY_ROLE.agent;

  return (
    <>
      <PageHeader title="Help & Support" subtitle="Answers to common agent questions" />

      <div className="max-w-2xl mx-auto space-y-5">

        {/* FAQ card */}
        <Card padding={false}>
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-[#F1F5F9]">
            <div className="w-8 h-8 rounded-xl bg-[#EBF2FF] text-[#1A56DB] flex items-center justify-center">
              <HelpIcon className="w-4 h-4" />
            </div>
            <div>
              <p className="font-display font-semibold text-[#0F172A] text-sm">Frequently Asked Questions</p>
              <p className="text-xs text-[#94A3B8]">{faqs.length} questions for agents</p>
            </div>
          </div>

          {faqs.map((faq, i) => (
            <FaqItem
              key={i}
              q={faq.question}
              a={faq.answer}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </Card>

        {/* Contact card */}
        <Card>
          <p className="font-display font-semibold text-[#0F172A] mb-4">Still need help?</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {CONTACT_ITEMS.map(item => (
              <div
                key={item.label}
                className="flex items-start gap-3 p-4 rounded-xl border border-[#F1F5F9] hover:border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EBF2FF] text-[#1A56DB] flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{item.label}</p>
                  <p className="text-sm text-[#1A56DB] font-mono mt-0.5">{item.value}</p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </>
  );
}
