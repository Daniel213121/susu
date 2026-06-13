'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar, CUSTOMER_NAV } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';

const customerUser = { id: 'U3', name: 'Kwame Asante', role: 'customer' };

function buildCrumb(pathname: string) {
  return pathname
    .split('/')
    .filter(Boolean)
    .slice(1)
    .map(s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' '))
    .join(' › ');
}

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar
        nav={CUSTOMER_NAV}
        user={customerUser}
        role="customer"
        path={pathname}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <Topbar
        user={customerUser}
        role="customer"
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
