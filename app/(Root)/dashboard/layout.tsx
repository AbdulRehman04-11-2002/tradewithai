
import React from 'react';
import Sidebar from '@/components/ui/sidebar';
import Navbar from '@/components/ui/navbar';

export default function DashboardLayout({children}: {children: React.ReactNode;}) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 ml-56 flex flex-col h-screen">
        <div className="sticky top-0 z-10 bg-white shadow-sm">
          <Navbar />
        </div>
        <main className="flex-1 bg-[#f6f6f9] overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
