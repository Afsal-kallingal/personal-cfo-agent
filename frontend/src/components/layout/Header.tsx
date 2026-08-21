import React, { useState } from 'react';
import { useAuth, NavigationTab } from '../../context/AuthContext';

export const Header: React.FC = () => {
  const { user, currency, activeTab, setActiveTab, setIsSearchOpen, setIsAddExpenseOpen, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { id: NavigationTab; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'DASHBOARD', icon: 'dashboard' },
    { id: 'ai_chat', label: 'AI CFO ADVISOR', icon: 'auto_awesome' },
    { id: 'money', label: 'EXPENSES & INCOMES', icon: 'receipt_long' },
    { id: 'fixed_expenses', label: 'FIXED EXPENSES', icon: 'autorenew' },
    { id: 'wealth', label: 'WEALTH & ASSETS', icon: 'account_balance' },
    { id: 'planning', label: 'PLANNING & GOALS', icon: 'calendar_today' },
    { id: 'settings', label: 'SETTINGS', icon: 'settings' },
  ];

  const handleMobileNav = (tabId: NavigationTab) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Top Bar */}
      <header className="hidden lg:flex fixed top-0 right-0 left-64 h-16 border-b border-[#1F1F1F] bg-[#0D0D0D]/95 backdrop-blur-md items-center justify-between px-8 z-30 select-none">
        {/* Search trigger */}
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div
            onClick={() => setIsSearchOpen(true)}
            className="w-full relative flex items-center bg-[#141414] hover:bg-[#1A1A1A] border border-[#262626] hover:border-[#383838] rounded-lg px-3.5 py-2 cursor-pointer transition-all text-sm text-[#A3A3A3] group"
          >
            <span className="material-symbols-outlined text-[18px] mr-2 text-[#737373] group-hover:text-[#D4AF37] transition-colors">
              search
            </span>
            <span className="font-normal text-xs tracking-wide">
              Search expenses, payees, transactions...
            </span>
            <kbd className="ml-auto text-[10px] font-mono bg-[#222222] border border-[#333333] px-1.5 py-0.5 rounded text-[#737373]">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5">
          {/* Currency Indicator */}
          <div className="flex items-center gap-1.5 bg-[#141414] border border-[#262626] px-3 py-1.5 rounded-lg text-xs font-mono">
            <span className="text-[#10B981] font-bold">₹</span>
            <span className="text-[#D4AF37] font-bold">INR</span>
            <span className="text-[#737373] text-[10px]">Default</span>
          </div>

          <div className="h-4 w-px bg-[#262626]"></div>

          {/* Quick Add Expense Action */}
          <button
            onClick={() => setIsAddExpenseOpen(true)}
            className="flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-red-950/60 text-red-400 hover:bg-red-900/60 border border-red-800/40 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>+ Expense</span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-2.5 pl-2">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover border border-[#333333]"
            />
            <div className="text-left">
              <div className="text-xs font-bold text-[#F5F5F5]">{user.name}</div>
              <span className="text-[10px] font-mono text-[#737373]">{user.role}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 left-0 w-full z-40 flex items-center justify-between px-4 h-15 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#1F1F1F]">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="w-9 h-9 rounded-lg bg-[#141414] border border-[#262626] flex items-center justify-center text-[#F5F5F5] active:bg-[#1F1F1F]"
            aria-label="Open Navigation"
          >
            <span className="material-symbols-outlined text-[22px] text-[#D4AF37]">menu</span>
          </button>

          <div onClick={() => setActiveTab('dashboard')} className="flex items-center gap-1.5 cursor-pointer">
            <span className="font-serif text-lg font-bold tracking-widest text-[#D4AF37] uppercase">
              KRATOS
            </span>
            <span className="text-[9px] font-mono bg-[#D4AF37]/15 text-[#D4AF37] px-1.5 py-0.2 rounded border border-[#D4AF37]/30 font-bold">
              INR ₹
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddExpenseOpen(true)}
            className="px-2.5 py-1 rounded bg-red-950/60 text-red-400 border border-red-800/40 text-xs font-mono font-bold"
          >
            + Exp
          </button>

          <div
            onClick={() => setActiveTab('settings')}
            className="w-8 h-8 rounded-full overflow-hidden border border-[#333333] cursor-pointer shrink-0"
          >
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div onClick={() => setIsMobileMenuOpen(false)} className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fadeIn" />

          <div className="fixed inset-y-0 left-0 w-4/5 max-w-xs bg-[#0D0D0D] border-r border-[#242424] flex flex-col p-5 shadow-2xl z-10 overflow-y-auto animate-slideInLeft">
            <div className="flex items-center justify-between pb-4 border-b border-[#1F1F1F]">
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl font-bold tracking-widest text-[#D4AF37]">
                  KRATOS
                </span>
                <span className="text-[9px] font-mono bg-[#D4AF37]/15 text-[#D4AF37] px-1.5 py-0.5 rounded border border-[#D4AF37]/30 font-bold">
                  INR ₹
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-lg text-[#737373] hover:text-[#F5F5F5]"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>

            <div className="flex items-center gap-3 my-4 p-3 rounded-xl bg-[#141414] border border-[#222222]">
              <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-[#333333]" />
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-semibold text-[#F5F5F5] truncate">{user.name}</h4>
                <p className="text-[10px] font-mono text-[#A3A3A3] truncate">{user.email}</p>
              </div>
            </div>

            <div className="flex-1 space-y-1 py-2">
              {navItems.map(item => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleMobileNav(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                      isActive
                        ? 'bg-[#181818] text-[#D4AF37] font-bold border-l-2 border-[#D4AF37]'
                        : 'text-[#A3A3A3] hover:bg-[#141414] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    <span className="text-xs tracking-wider">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#1F1F1F] mt-auto">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="w-full py-2.5 px-3 rounded-lg bg-[#141414] border border-[#242424] text-[#EF4444] text-xs font-mono flex items-center justify-center gap-1.5"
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
