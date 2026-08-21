import React from 'react';
import { useAuth, NavigationTab } from '../../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { user, activeTab, setActiveTab, setIsAddExpenseOpen, logout } = useAuth();

  const navItems: { id: NavigationTab; label: string; icon: string; badge?: string }[] = [
    { id: 'dashboard', label: 'DASHBOARD', icon: 'dashboard' },
    { id: 'ai_chat', label: 'AI CFO ADVISOR', icon: 'auto_awesome', badge: 'AI' },
    { id: 'money', label: 'EXPENSES & INCOMES', icon: 'receipt_long' },
    { id: 'fixed_expenses', label: 'FIXED EXPENSES', icon: 'autorenew' },
    { id: 'wealth', label: 'WEALTH & ASSETS', icon: 'account_balance' },
    { id: 'planning', label: 'PLANNING & GOALS', icon: 'calendar_today' },
    { id: 'settings', label: 'SETTINGS', icon: 'settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#0D0D0D] hidden lg:flex flex-col py-7 px-5 border-r border-[#1F1F1F] z-40 select-none">
      {/* Brand Header */}
      <div className="mb-6 px-2">
        <div
          onClick={() => setActiveTab('dashboard')}
          className="cursor-pointer group flex items-center justify-between"
        >
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-widest text-[#D4AF37] group-hover:text-[#F5E6AD] transition-colors">
              KRATOS
            </h1>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#A3A3A3] uppercase mt-0.5">
              Personal CFO (INR ₹)
            </p>
          </div>
          <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
        </div>
      </div>

      {/* User Profile Card */}
      <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#141414] border border-[#222222] mb-6 group">
        <div className="w-11 h-11 rounded-full overflow-hidden border border-[#333333] shrink-0 relative">
          <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#10B981] border-2 border-[#0D0D0D]"></span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-[#F5F5F5] truncate group-hover:text-[#D4AF37] transition-colors">
            {user.name}
          </h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[10px] font-bold tracking-wider text-[#A3A3A3] uppercase font-mono truncate">
              {user.title}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar py-1">
        {navItems.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left transition-all duration-200 group ${
                isActive
                  ? 'bg-[#181818] text-[#D4AF37] font-semibold border-r-2 border-[#D4AF37]'
                  : 'text-[#A3A3A3] hover:bg-[#141414] hover:text-[#FFFFFF]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] transition-transform group-hover:scale-110 ${
                    isActive ? 'text-[#D4AF37]' : 'text-[#737373] group-hover:text-[#F5F5F5]'
                  }`}
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                <span className="text-[11px] tracking-[0.1em] font-semibold">
                  {item.label}
                </span>
              </div>
              {item.badge && (
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Action Area */}
      <div className="mt-auto pt-4 space-y-3">
        <button
          onClick={() => setIsAddExpenseOpen(true)}
          className="w-full py-2.5 px-4 rounded bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-98"
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
          Record Expense
        </button>

        {/* Footer Sign Out */}
        <div className="pt-2 border-t border-[#1F1F1F] flex items-center justify-between text-[#737373] text-xs px-1">
          <span className="text-[10px] font-mono text-[#525252]">INR (₹) Mode</span>
          <button
            onClick={logout}
            className="hover:text-[#F87171] transition-colors flex items-center gap-1 text-[11px]"
          >
            <span className="material-symbols-outlined text-[14px]">logout</span>
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
};
