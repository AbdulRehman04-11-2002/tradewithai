'use client'

import React from 'react';
import Image from 'next/image';
import {
  LuLayoutDashboard,
  LuWorkflow,
  LuFileText,
  LuFileStack,
  LuBanknote,
  LuMail,
  LuSettings,
  LuBook,
  LuUsers,
  LuMegaphone,
} from 'react-icons/lu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', icon: LuLayoutDashboard, href: '/dashboard' },
    { name: 'Workflow Builder', icon: LuWorkflow, href: '/dashboard/workflow-builder' },
    { name: 'Templates', icon: LuFileText, href: '/dashboard/templates' },
    { name: 'Trade Documents', icon: LuFileStack, href: '#' },
    { name: 'My Request', icon: LuBanknote, href: '#' },
    { name: 'Email Templates', icon: LuMail, href: '#' },
    { name: 'Rule Set', icon: LuSettings, href: '#' },
    { name: 'AI Module', icon: LuMegaphone, href: '#' },
    { name: 'API Documents', icon: LuBook, href: '#' },
    { name: 'Roles', icon: LuUsers, href: '#' },
  ];

  return (
    <div className="flex flex-col h-screen bg-white  w-56 fixed top-0 left-0 bottom-0 z-30">
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;  
          scrollbar-width: none; 
        }
      `}</style>
      <div className="flex items-center p-2 border-b border-gray-200">
        <Link href="/"><Image src="/assets/logo.svg" alt="Tredora Logo" width={40} height={40} className="mr-3" /></Link>
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Tredora.io</h1>
          <p className="text-sm text-gray-500">Workplace</p>
        </div>
      </div>
      <nav className="flex-1 px-2 py-4 overflow-y-auto hide-scrollbar">
        <ul>
          {navItems.map((item) => (
            <li key={item.name} className="mb-1 text-sm">
              <Link
                href={item.href}
                className={`flex items-center p-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200
                  ${pathname === item.href ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'}`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="relative mt-auto">
        <Image src="/assets/gradient.svg" alt="Gradient Background" objectFit="cover" width={22} height={28} className="pr-9 w-38 h-22" />
      </div>
    </div>
  );
}
