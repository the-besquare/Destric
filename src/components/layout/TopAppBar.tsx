"use client";

import React from 'react';
import { usePathname } from 'next/navigation';

export function TopAppBar() {
  const pathname = usePathname();

  // Basic title logic based on route
  const getTitle = () => {
    if (pathname?.startsWith('/explore')) return 'Explore';
    if (pathname?.startsWith('/create')) return 'Create';
    if (pathname?.startsWith('/inbox')) return 'Messages';
    if (pathname?.startsWith('/identity')) return 'Profile';
    return 'Kothrud, Pune'; // Mock location for Local feed
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface-950/80 backdrop-blur-md border-b border-surface-800">
      <div className="flex h-56 items-center justify-between px-16 md:px-24">
        <div className="flex items-center gap-8">
          {pathname?.startsWith('/local') && (
            <svg className="w-16 h-16 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          )}
          <h1 className="text-16 font-semibold text-foreground">{getTitle()}</h1>
        </div>

        {pathname?.startsWith('/local') && (
          <div className="flex items-center gap-8 text-surface-400">
            <svg className="w-16 h-16 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
            </svg>
            <span className="text-14 font-medium text-foreground">25°C</span>
          </div>
        )}
      </div>
    </header>
  );
}
