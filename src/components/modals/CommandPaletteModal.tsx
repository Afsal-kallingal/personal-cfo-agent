import React, { useState, useEffect } from 'react';
import { useAuth, NavigationTab } from '../../context/AuthContext';

export const CommandPaletteModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setActiveTab, setIsNewTxModalOpen } = useAuth();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const actions = [
    { id: 'dash', label: 'Go to Executive Dashboard', category: 'Navigation', icon: 'dashboard', action: () => setActiveTab('dashboard') },
    { id: 'intel', label: 'Open Strategic Intelligence & Foresight', category: 'Navigation', icon: 'psychology', action: () => setActiveTab('intelligence') },
    { id: 'ai', label: 'Chat with AI CFO Agent', category: 'Intelligence', icon: 'auto_awesome', action: () => setActiveTab('ai_chat') },
    { id: 'money', label: 'View Money & Transactions Ledger', category: 'Navigation', icon: 'payments', action: () => setActiveTab('money') },
    { id: 'wealth', label: 'View Wealth & Asset Allocation', category: 'Portfolio', icon: 'account_balance', action: () => setActiveTab('wealth') },
    { id: 'planning', label: 'Open Planning & Commitments', category: 'Planning', icon: 'calendar_today', action: () => setActiveTab('planning') },
    { id: 'specs', label: 'Browse Backend API Specs & DDL', category: 'Developer', icon: 'code', action: () => setActiveTab('specs') },
    { id: 'new_tx', label: 'Log New Financial Entry', category: 'Action', icon: 'add_circle', action: () => setIsNewTxModalOpen(true) }
  ];

  const filtered = actions.filter(a => a.label.toLowerCase().includes(query.toLowerCase()) || a.category.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-xl rounded-xl overflow-hidden border border-[#2A2A2A] shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#1F1F1F] bg-[#141414]">
          <span className="material-symbols-outlined text-[20px] text-[#D4AF37] mr-3">search</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command, search asset, or jump to view..."
            className="w-full bg-transparent text-sm text-[#F5F5F5] placeholder-[#525252] focus:outline-none"
          />
          <kbd className="text-[10px] font-mono bg-[#222222] border border-[#333333] px-1.5 py-0.5 rounded text-[#A3A3A3]">
            ESC
          </kbd>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.map(item => (
            <button
              key={item.id}
              onClick={() => {
                item.action();
                setIsSearchOpen(false);
              }}
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#181818] transition-colors text-left group"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-[#737373] group-hover:text-[#D4AF37]">
                  {item.icon}
                </span>
                <span className="text-xs font-medium text-[#F5F5F5] group-hover:text-[#D4AF37]">
                  {item.label}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#737373] uppercase">
                {item.category}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
