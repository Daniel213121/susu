'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar, AGENT_NAV } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';

const agentUser = { id: 'U2', name: 'Ama Owusu', role: 'agent' };

function buildCrumb(pathname: string) {
  return pathname
    .split('/')
    .filter(Boolean)
    .slice(1)
    .map(s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' '))
    .join(' › ');
}

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar
        nav={AGENT_NAV}
        user={agentUser}
        role="agent"
        path={pathname}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <Topbar
        user={agentUser}
        role="agent"
        crumb={buildCrumb(pathname)}
        onMenu={() => setSidebarOpen(true)}
      />
      <main className="lg:pl-64 pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </div>
      </main>
    </div>
  );
}
