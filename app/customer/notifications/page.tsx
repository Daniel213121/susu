'use client';
import { useState }     from 'react';
import { PageHeader }   from '@/components/ui/PageHeader';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button }       from '@/components/ui/Button';
import { EmptyState }   from '@/components/ui/EmptyState';
import { NotificationsIcon } from '@/components/icons/Icons';
import { MOCK_NOTIFICATIONS } from '@/lib/data';
import { formatShortDate } from '@/lib/utils';

type Item = typeof MOCK_NOTIFICATIONS[0];

const INITIAL = MOCK_NOTIFICATIONS.filter(n => n.audience === 'all' || n.audience === 'customer');

export default function CustomerNotifications() {
  const [items, setItems] = useState<Item[]>(INITIAL);

  const unreadCount = items.filter(n => !n.read).length;

  function markRead(id: string) {
    setItems(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }

  function markAll() {
    setItems(prev => prev.map(n => ({ ...n, read: true })));
  }

  return (
    <>
      <PageHeader
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
        action={
          unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAll}>Mark all read</Button>
          )
        }
      />

      <Card padding={false}>
        <div className="px-4 sm:px-5 py-4 border-b border-[#F1F5F9] flex items-center justify-between">
          <CardHeader title="Inbox" subtitle={`${items.length} notifications`} className="mb-0" />
        </div>

        {items.length === 0 ? (
          <div className="py-4">
            <EmptyState
              icon={<NotificationsIcon className="w-7 h-7" />}
              title="No notifications"
              message="You're all caught up! Check back later for updates."
            />
          </div>
        ) : (
          <div>
            {items.map(n => (
              <div
                key={n.id}
                className={`relative flex items-start gap-4 px-4 sm:px-5 py-4 border-b border-[#F1F5F9] last:border-0 transition-colors cursor-pointer hover:bg-[#F8FAFC] ${!n.read ? 'bg-[#EBF2FF]/30' : ''}`}
                onClick={() => markRead(n.id)}
              >
                {/* Unread left border */}
                {!n.read && (
                  <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-[#1A56DB] rounded-full" />
                )}

                {/* Bell icon circle */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${!n.read ? 'bg-[#EBF2FF] text-[#1A56DB]' : 'bg-[#F1F5F9] text-[#94A3B8]'}`}>
                  <NotificationsIcon className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm ${!n.read ? 'font-semibold text-[#0F172A]' : 'font-medium text-[#334155]'}`}>
                      {n.title}
                    </p>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-[#1A56DB] flex-shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-0.5 line-clamp-2">{n.body}</p>
                  <p className="text-[10px] text-[#CBD5E1] mt-1.5">{formatShortDate(n.date)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </>
  );
}
