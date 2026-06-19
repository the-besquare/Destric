"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function BottomNav() {
  const pathname = usePathname();

  const tabs = [
    { name: 'Local', path: '/local', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Explore', path: '/explore', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
    { name: 'Create', path: '/create', icon: 'M12 4v16m8-8H4', isAction: true },
    { name: 'Inbox', path: '/inbox', icon: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4' },
    { name: 'Identity', path: '/identity', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-950 border-t border-surface-800 z-50" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex justify-around items-center h-64 px-8">
        {tabs.map((tab) => {
          const isActive = pathname?.startsWith(tab.path) || false;
          return (
            <Link key={tab.name} href={tab.path} className="flex flex-col items-center justify-center flex-1 h-full">
              {tab.isAction ? (
                <div className="w-48 h-48 rounded-full bg-primary-600 flex items-center justify-center -mt-24 border-4 border-surface-950 shadow-lg">
                  <svg className="w-24 h-24 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                  </svg>
                </div>
              ) : (
                <>
                  <svg className={`w-24 h-24 mb-4 ${isActive ? 'text-primary-500' : 'text-surface-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                  </svg>
                  <span className={`text-10 ${isActive ? 'text-primary-500 font-medium' : 'text-surface-500'}`}>{tab.name}</span>
                </>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
