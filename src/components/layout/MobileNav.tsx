import React, { useState } from 'react';
import { useAuth, NavigationTab } from '../../context/AuthContext';

export const MobileNav: React.FC = () => {
  const { activeTab, setActiveTab, setIsNewTxModalOpen } = useAuth();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const mainTabs: { id: NavigationTab; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Overview', icon: 'dashboard' },
    { id: 'intelligence', label: 'Intelligence', icon: 'psychology' },
    { id: 'ai_chat', label: 'AI CFO', icon: 'auto_awesome' },
    { id: 'money', label: 'Ledger', icon: 'receipt_long' },
    { id: 'wealth', label: 'Wealth', icon: 'account_balance' }
  ];

  const secondaryTabs: { id: NavigationTab; label: string; icon: string; desc: string }[] = [
    { id: 'planning', label: 'Planning & Goals', icon: 'calendar_today', desc: 'Milestones & commitments' },
    { id: 'specs', label: 'API Specs & DDL', icon: 'code', desc: 'Enterprise data contracts' },
    { id: 'settings', label: 'Settings & Security', icon: 'settings', desc: 'Preferences & persona' }
  ];

  const isSecondaryActive = secondaryTabs.some(t => t.id === activeTab);

  return (
    <>
      {/* Secondary More Sheet */}
      {isMoreOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setIsMoreOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-fadeIn"
          />
          <div className="fixed bottom-18 left-3 right-3 bg-[#121212] border border-[#2A2A2A] rounded-2xl p-4 shadow-2xl z-10 animate-slideInUp space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#1F1F1F]">
              <span className="text-[11px] font-mono text-[#D4AF37] font-bold uppercase tracking-wider">
                Extended Modules
              </span>
              <button
                onClick={() => setIsMoreOpen(false)}
                className="text-[#737373] hover:text-[#F5F5F5] p-1"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {secondaryTabs.map(tab => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMoreOpen(false);
                    }}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-[#1C1C1C] border-[#D4AF37] text-[#D4AF37]'
                        : 'bg-[#161616] border-[#242424] text-[#A3A3A3] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[22px] text-[#D4AF37]">
                        {tab.icon}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#F5F5F5]">{tab.label}</div>
                        <div className="text-[10px] text-[#737373]">{tab.desc}</div>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-[18px] text-[#737373]">
                      chevron_right
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Primary Bottom Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-40 flex items-center justify-between px-2 pt-1 pb-[max(0.6rem,env(safe-area-inset-bottom))] bg-[#0D0D0D]/95 backdrop-blur-md border-t border-[#1F1F1F] shadow-2xl">
        <div className="flex items-center justify-around flex-1 gap-0.5">
          {mainTabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setIsMoreOpen(false);
                }}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all duration-150 min-h-[48px] flex-1 ${
                  isActive
                    ? 'text-[#D4AF37] bg-[#D4AF37]/10 font-bold'
                    : 'text-[#737373] hover:text-[#F5F5F5] active:bg-[#141414]'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px] mb-0.5"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {tab.icon}
                </span>
                <span className="text-[9px] font-medium tracking-tight whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}

          {/* More Trigger */}
          <button
            onClick={() => setIsMoreOpen(!isMoreOpen)}
            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all min-h-[48px] flex-1 ${
              isSecondaryActive || isMoreOpen
                ? 'text-[#D4AF37] bg-[#D4AF37]/10 font-bold'
                : 'text-[#737373] hover:text-[#F5F5F5]'
            }`}
          >
            <span className="material-symbols-outlined text-[20px] mb-0.5">
              more_horiz
            </span>
            <span className="text-[9px] font-medium tracking-tight">
              More
            </span>
          </button>
        </div>

        {/* Floating Quick Action */}
        <button
          onClick={() => {
            setIsMoreOpen(false);
            setIsNewTxModalOpen(true);
          }}
          className="w-10 h-10 ml-1 rounded-xl bg-[#D4AF37] text-[#0A0A0A] flex items-center justify-center shadow-lg active:scale-95 shrink-0"
          title="Add Transaction"
          aria-label="Add Transaction"
        >
          <span className="material-symbols-outlined text-[22px] font-bold">add</span>
        </button>
      </nav>
    </>
  );
};
