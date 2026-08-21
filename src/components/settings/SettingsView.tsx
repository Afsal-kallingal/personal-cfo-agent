import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_PROFILES } from '../../services/apiService';
import { CurrencyCode } from '../../types/api';

export const SettingsView: React.FC = () => {
  const { user, currency, setCurrency, switchProfile, logout } = useAuth();

  const currencies: CurrencyCode[] = ['USD', 'INR', 'EUR', 'GBP'];

  return (
    <div className="space-y-6 sm:space-y-8 pb-16 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
          System & Sovereign Security
        </h1>
        <p className="text-xs text-[#A3A3A3] mt-0.5">
          Manage private wealth operating credentials, security tiers, and display currencies.
        </p>
      </div>

      {/* Profile Card */}
      <div className="glass-panel p-4 sm:p-6 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5 border border-[#242424]">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[#2A2A2A] shrink-0">
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#F5F5F5]">{user.name}</h2>
              <span className="text-[9px] sm:text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 uppercase">
                {user.role}
              </span>
            </div>
            <p className="text-xs text-[#A3A3A3] font-mono mt-0.5">{user.email}</p>
            <div className="text-[10px] sm:text-[11px] text-[#10B981] font-mono mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
              {user.securityTier} Protection Active
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full sm:w-auto px-4 py-2 rounded-lg bg-[#161616] hover:bg-[#EF4444]/15 border border-[#262626] hover:border-[#EF4444]/30 text-xs font-mono text-[#EF4444] transition-colors text-center"
        >
          Sign Out of Session
        </button>
      </div>

      {/* Switch Demo Persona */}
      <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-4 border border-[#242424]">
        <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">
          Switch Demo Persona
        </h3>
        <p className="text-xs text-[#A3A3A3]">
          Toggle between Chief Financial Officer (USD / Institutional) and Admin (INR / Personal CFO).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
          {DEMO_PROFILES.map(p => (
            <div
              key={p.id}
              onClick={() => switchProfile(p.id)}
              className={`p-3.5 sm:p-4 rounded-xl cursor-pointer border transition-all flex items-center gap-3 ${
                user.id === p.id
                  ? 'bg-[#181818] border-[#D4AF37] shadow-md'
                  : 'bg-[#121212] border-[#222222] hover:border-[#333333]'
              }`}
            >
              <img src={p.avatarUrl} alt={p.name} className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-cover border border-[#2A2A2A] shrink-0" />
              <div className="min-w-0">
                <div className="font-sans font-bold text-xs sm:text-sm text-[#F5F5F5] truncate">{p.name}</div>
                <div className="text-[10px] font-mono text-[#737373] uppercase truncate">{p.title} ({p.preferredCurrency})</div>
              </div>
              {user.id === p.id && (
                <span className="material-symbols-outlined text-[#D4AF37] text-[18px] sm:text-[20px] ml-auto shrink-0">
                  check_circle
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Currency Configuration */}
      <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-4 border border-[#242424]">
        <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">
          Display Currency & Units
        </h3>
        <p className="text-xs text-[#A3A3A3]">
          Controls currency symbol, compact notation (M/B vs L/Cr), and market rate scaling.
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-3 pt-1">
          {currencies.map(c => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg font-mono text-xs font-bold border transition-all ${
                currency === c
                  ? 'bg-[#D4AF37] text-[#0A0A0A] border-[#D4AF37] shadow-md'
                  : 'bg-[#141414] text-[#A3A3A3] border-[#262626] hover:border-[#383838]'
              }`}
            >
              {c} ({c === 'USD' ? '$' : c === 'INR' ? '₹' : c === 'EUR' ? '€' : '£'})
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
