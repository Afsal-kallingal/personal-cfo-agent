import React, { useState } from 'react';
import { useAuth, NavigationTab } from '../../context/AuthContext';
import { CurrencyCode } from '../../types/api';
import { DEMO_PROFILES } from '../../services/apiService';

export const Header: React.FC = () => {
  const { user, currency, setCurrency, activeTab, setActiveTab, setIsSearchOpen, setIsNewTxModalOpen, switchProfile, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currencies: CurrencyCode[] = ['USD', 'INR', 'EUR', 'GBP'];

  const allNavItems: { id: NavigationTab; label: string; icon: string; badge?: string }[] = [
    { id: 'dashboard', label: 'DASHBOARD', icon: 'dashboard' },
    { id: 'intelligence', label: 'INTELLIGENCE', icon: 'psychology' },
    { id: 'ai_chat', label: 'AI CFO AGENT', icon: 'auto_awesome' },
    { id: 'money', label: 'MONEY & LEDGER', icon: 'payments' },
    { id: 'wealth', label: 'WEALTH & ASSETS', icon: 'account_balance' },
    { id: 'planning', label: 'PLANNING & GOALS', icon: 'calendar_today' },
    { id: 'specs', label: 'API SPECS & DDL', icon: 'code', badge: 'v1.0' },
    { id: 'settings', label: 'SETTINGS & SYSTEM', icon: 'settings' }
  ];

  const handleMobileNav = (tabId: NavigationTab) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Top Bar */}
      <header className="hidden lg:flex fixed top-0 right-0 left-64 h-16 border-b border-[#1F1F1F] bg-[#0D0D0D]/95 backdrop-blur-md items-center justify-between px-8 z-30 select-none">
        {/* Search / Command trigger */}
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div
            onClick={() => setIsSearchOpen(true)}
            className="w-full relative flex items-center bg-[#141414] hover:bg-[#1A1A1A] border border-[#262626] hover:border-[#383838] rounded-lg px-3.5 py-2 cursor-pointer transition-all text-sm text-[#A3A3A3] group"
          >
            <span className="material-symbols-outlined text-[18px] mr-2 text-[#737373] group-hover:text-[#D4AF37] transition-colors">
              search
            </span>
            <span className="font-normal text-xs tracking-wide">
              Search commands, holdings, transactions...
            </span>
            <kbd className="ml-auto text-[10px] font-mono bg-[#222222] border border-[#333333] px-1.5 py-0.5 rounded text-[#737373]">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          {/* Status Indicator */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#A3A3A3]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></div>
            <span className="text-[10px] tracking-widest uppercase font-semibold">
              CFO Analysis Active
            </span>
          </div>

          <div className="h-4 w-px bg-[#262626]"></div>

          {/* Currency Switcher */}
          <div className="flex items-center bg-[#141414] border border-[#262626] rounded-lg p-0.5">
            {currencies.map(c => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded transition-all ${
                  currency === c
                    ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-sm'
                    : 'text-[#737373] hover:text-[#F5F5F5]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Notifications */}
          <button 
            onClick={() => setActiveTab('ai_chat')}
            className="relative text-[#A3A3A3] hover:text-[#D4AF37] transition-colors p-1.5 rounded-lg hover:bg-[#1A1A1A]"
            title="Strategic Notifications"
          >
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#EF4444] border border-[#0D0D0D]"></span>
          </button>

          {/* Direct API Specs Button */}
          <button
            onClick={() => setActiveTab('specs')}
            className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1A1A1A] border border-[#262626] text-[#F5F5F5] transition-colors"
            title="View Backend API Spec Documentation"
          >
            <span className="material-symbols-outlined text-[16px] text-[#D4AF37]">description</span>
            <span>API Docs</span>
          </button>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 left-0 w-full z-40 flex items-center justify-between px-3.5 sm:px-6 h-15 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#1F1F1F]">
        <div className="flex items-center gap-2.5">
          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="w-9 h-9 rounded-lg bg-[#141414] border border-[#262626] flex items-center justify-center text-[#F5F5F5] active:bg-[#1F1F1F] transition-colors"
            aria-label="Open Navigation Menu"
          >
            <span className="material-symbols-outlined text-[22px] text-[#D4AF37]">menu</span>
          </button>

          <div 
            onClick={() => setActiveTab('dashboard')} 
            className="flex items-center gap-1.5 cursor-pointer"
          >
            <span className="font-serif text-lg font-bold tracking-widest text-[#D4AF37] uppercase">
              KRATOS
            </span>
            <span className="text-[9px] font-mono bg-[#D4AF37]/15 text-[#D4AF37] px-1.5 py-0.2 rounded border border-[#D4AF37]/30 font-bold">
              CFO
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile Currency Switcher */}
          <div className="flex items-center bg-[#141414] border border-[#262626] rounded-lg p-0.5">
            {currencies.map(c => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded transition-all ${
                  currency === c
                    ? 'bg-[#D4AF37] text-[#0A0A0A]'
                    : 'text-[#737373]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-8 h-8 rounded-lg bg-[#141414] border border-[#262626] flex items-center justify-center text-[#A3A3A3] hover:text-[#D4AF37]"
            aria-label="Search"
          >
            <span className="material-symbols-outlined text-[18px]">search</span>
          </button>

          <div
            onClick={() => setActiveTab('settings')}
            className="w-8 h-8 rounded-full overflow-hidden border border-[#333333] cursor-pointer shrink-0"
          >
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Mobile Drawer / Slide-Over Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fadeIn"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 left-0 w-4/5 max-w-xs bg-[#0D0D0D] border-r border-[#242424] flex flex-col p-5 shadow-2xl z-10 overflow-y-auto animate-slideInLeft">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#1F1F1F]">
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl font-bold tracking-widest text-[#D4AF37]">
                  KRATOS
                </span>
                <span className="text-[9px] font-mono bg-[#D4AF37]/15 text-[#D4AF37] px-1.5 py-0.5 rounded border border-[#D4AF37]/30 font-bold">
                  Personal CFO
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-lg text-[#737373] hover:text-[#F5F5F5] hover:bg-[#181818]"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>

            {/* Current Executive Info */}
            <div className="flex items-center gap-3 my-4 p-3 rounded-xl bg-[#141414] border border-[#222222]">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#333333] shrink-0">
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-semibold text-[#F5F5F5] truncate">{user.name}</h4>
                <p className="text-[10px] font-mono text-[#A3A3A3] truncate">{user.title}</p>
              </div>
            </div>

            {/* Persona Switcher in Mobile Drawer */}
            <div className="mb-4 space-y-1.5">
              <span className="text-[10px] font-mono text-[#737373] uppercase tracking-wider block">
                Switch Executive Persona
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {DEMO_PROFILES.map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      switchProfile(p.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`p-2 rounded-lg border text-left font-mono text-xs transition-all ${
                      user.id === p.id
                        ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/10 font-bold'
                        : 'border-[#242424] bg-[#141414] text-[#A3A3A3] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <div className="truncate text-[11px]">{p.name.split(' ')[0]}</div>
                    <div className="text-[9px] text-[#737373]">{p.preferredCurrency}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation List */}
            <div className="flex-1 space-y-1 py-2">
              <span className="text-[10px] font-mono text-[#737373] uppercase tracking-wider block mb-1">
                Navigation Modules
              </span>
              {allNavItems.map(item => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleMobileNav(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${
                      isActive
                        ? 'bg-[#181818] text-[#D4AF37] font-bold border-l-2 border-[#D4AF37]'
                        : 'text-[#A3A3A3] hover:bg-[#141414] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          isActive ? 'text-[#D4AF37]' : 'text-[#737373]'
                        }`}
                        style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        {item.icon}
                      </span>
                      <span className="text-xs tracking-wider">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons in Drawer */}
            <div className="pt-4 border-t border-[#1F1F1F] space-y-2 mt-auto">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsNewTxModalOpen(true);
                }}
                className="w-full py-2.5 px-3 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                Log Entry
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="w-full py-2 px-3 rounded-lg bg-[#141414] border border-[#242424] text-[#EF4444] text-xs font-mono flex items-center justify-center gap-1.5 hover:bg-[#1E1414]"
              >
                <span className="material-symbols-outlined text-[16px]">logout</span>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
