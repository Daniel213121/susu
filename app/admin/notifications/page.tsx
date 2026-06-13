'use client';
import { useState } from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }       from '@/components/ui/Button';
import { Input }        from '@/components/ui/Input';
import { Textarea }     from '@/components/ui/Textarea';
import { Select }       from '@/components/ui/Select';
import { Badge }        from '@/components/ui/Badge';
import {
  NotificationsIcon, CheckIcon, WarningIcon, DangerIcon, PlusIcon,
} from '@/components/icons/Icons';
import { MOCK_NOTIFICATIONS } from '@/lib/data';
import { formatShortDate } from '@/lib/utils';

// ── Notification item ─────────────────────────────────────────────────────────

function NotificationItem({ n }: { n: typeof MOCK_NOTIFICATIONS[0] }) {
  const audienceColor: Record<string, string> = {
    all:      'bg-slate-100 text-slate-500',
    customer: 'bg-emerald-50 text-emerald-600',
    agent:    'bg-amber-50 text-amber-600',
  };
  return (
    <div className={`flex gap-3 p-3 rounded-xl transition-colors ${!n.read ? 'bg-[#EBF2FF]/50' : 'hover:bg-[#F8FAFC]'}`}>
      {/* Unread indicator */}
      <div className="pt-1 flex-shrink-0">
        <div className={`w-2 h-2 rounded-full mt-0.5 ${!n.read ? 'bg-[#1A56DB]' : 'bg-transparent'}`} />
      </div>
      {/* Left blue border for unread */}
      <div className={`absolute left-0 top-0 bottom-0 w-0.5 rounded-full ${!n.read ? 'bg-[#1A56DB]' : ''}`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm ${!n.read ? 'font-semibold text-[#0F172A]' : 'font-medium text-[#334155]'}`}>
            {n.title}
          </p>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full capitalize flex-shrink-0 ${audienceColor[n.audience]}`}>
            {n.audience}
          </span>
        </div>
        <p className="text-xs text-[#94A3B8] mt-0.5 line-clamp-2">{n.body}</p>
        <p className="text-[10px] text-[#CBD5E1] mt-1">{formatShortDate(n.date)}</p>
      </div>
    </div>
  );
}

// ── Send form ─────────────────────────────────────────────────────────────────

const TARGET_OPTIONS = [
  { value: 'all',      label: 'All Users' },
  { value: 'customer', label: 'Customers Only' },
  { value: 'agent',    label: 'Agents Only' },
];

const PRIORITY_OPTIONS = [
  { value: 'normal',    label: 'Normal' },
  { value: 'important', label: 'Important' },
  { value: 'urgent',    label: 'Urgent' },
];

export default function AdminNotifications() {
  const [title,    setTitle]    = useState('');
  const [message,  setMessage]  = useState('');
  const [target,   setTarget]   = useState('all');
  const [priority, setPriority] = useState('normal');
  const [loading,  setLoading]  = useState(false);
  const [sent,     setSent]     = useState(false);

  function handleSend(e: { preventDefault(): void }) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 650);
  }

  function resetForm() {
    setTitle(''); setMessage(''); setTarget('all'); setPriority('normal'); setSent(false);
  }

  const targetLabel = TARGET_OPTIONS.find(t => t.value === target)?.label ?? '';

  return (
    <>
      <PageHeader
        title="Notifications"
        subtitle="Send system-wide announcements to users"
      />

      <div className="grid lg:grid-cols-3 gap-5">

        {/* ── Send form ── */}
        <Card className="lg:col-span-2">
          <CardHeader title="Send Notification" subtitle="Compose and broadcast a message" />

          {sent ? (
            /* Success state */
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckIcon className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A] mb-1">Notification Sent!</h3>
              <p className="text-sm text-[#94A3B8] mb-6">
                Your message has been delivered to <span className="font-medium text-[#334155]">{targetLabel}</span>.
              </p>
              <Button variant="secondary" icon={<PlusIcon className="w-4 h-4" />} onClick={resetForm}>
                Send Another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-4">
              {/* Priority warning banners */}
              {priority === 'urgent' && (
                <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <WarningIcon className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">
                    <span className="font-semibold">Urgent</span> — this notification will be highlighted prominently for all recipients.
                  </p>
                </div>
              )}
              {priority === 'important' && (
                <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
                  <DangerIcon className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700">
                    <span className="font-semibold">Important</span> — recipients will see a badge indicator on this notification.
                  </p>
                </div>
              )}

              <Input
                label="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. System Maintenance Notice"
                required
              />

              <Textarea
                label="Message"
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Write your notification message here…"
                rows={4}
                required
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <Select
                  label="Audience"
                  value={target}
                  onChange={e => setTarget(e.target.value)}
                  options={TARGET_OPTIONS}
                />
                <Select
                  label="Priority"
                  value={priority}
                  onChange={e => setPriority(e.target.value)}
                  options={PRIORITY_OPTIONS}
                />
              </div>

              {/* Preview */}
              {(title || message) && (
                <div className="border border-[#E2E8F0] rounded-xl p-4 bg-[#F8FAFC]">
                  <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <NotificationsIcon className="w-3.5 h-3.5" />
                    Preview
                  </p>
                  <p className="font-semibold text-sm text-[#0F172A]">{title || 'Untitled'}</p>
                  {message && (
                    <p className="text-sm text-[#475569] mt-1 line-clamp-3">{message}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <Badge status={target === 'all' ? 'active' : target === 'customer' ? 'scheduled' : 'pending'}>
                      {targetLabel}
                    </Badge>
                    {priority !== 'normal' && (
                      <Badge status={priority === 'urgent' ? 'overdue' : 'pending'}>
                        {priority}
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  icon={<NotificationsIcon className="w-4 h-4" />}
                  disabled={loading || !title || !message}
                >
                  {loading ? 'Sending…' : 'Send Notification'}
                </Button>
              </div>
            </form>
          )}
        </Card>

        {/* ── Recent notifications ── */}
        <Card padding={false}>
          <div className="px-5 pt-5 pb-3 border-b border-[#F1F5F9]">
            <CardHeader
              title="Recent"
              subtitle={`${MOCK_NOTIFICATIONS.filter(n => !n.read).length} unread`}
              className="mb-0"
            />
          </div>
          <div className="py-2 px-2 space-y-0.5 relative">
            {MOCK_NOTIFICATIONS.map(n => (
              <div key={n.id} className="relative">
                {!n.read && (
                  <div className="absolute left-0 top-1 bottom-1 w-0.5 bg-[#1A56DB] rounded-full ml-2" />
                )}
                <NotificationItem n={n} />
              </div>
            ))}
          </div>
        </Card>

      </div>
    </>
  );
}
