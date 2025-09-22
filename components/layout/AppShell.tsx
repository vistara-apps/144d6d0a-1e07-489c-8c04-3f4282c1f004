'use client';

import { useState } from 'react';
import { Home, Target, Users, Settings, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  currentPage?: string;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home, id: 'dashboard' },
  { name: 'Goals', href: '/goals', icon: Target, id: 'goals' },
  { name: 'Social', href: '/social', icon: Users, id: 'social' },
  { name: 'Settings', href: '/settings', icon: Settings, id: 'settings' },
];

export function AppShell({ children, currentPage = 'dashboard' }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen gradient-bg">
      {/* Mobile header */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold text-white">RoundUp Crypto</h1>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="glass-card mx-4 mb-4 rounded-xl p-4">
            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200',
                      currentPage === item.id
                        ? 'bg-white/20 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon size={20} className="mr-3" />
                    {item.name}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen p-6">
          <div className="glass-card rounded-xl p-6 h-full">
            <h1 className="text-2xl font-bold text-white mb-8">RoundUp Crypto</h1>
            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200',
                      currentPage === item.id
                        ? 'bg-white/20 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    <Icon size={20} className="mr-3" />
                    {item.name}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 p-6">
          {children}
        </div>
      </div>

      {/* Mobile content */}
      <div className="lg:hidden p-4">
        {children}
      </div>
    </div>
  );
}
