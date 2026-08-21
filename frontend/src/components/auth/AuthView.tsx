import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_PROFILES } from '../../services/apiService';

export const AuthView: React.FC = () => {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('mohammed.afsal@kratos.finance');
  const [passcode, setPasscode] = useState('••••••••');
  const [rememberTrust, setRememberTrust] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(identifier, passcode);
    setLoading(false);
  };

  const handle1ClickLogin = async (profileId: string) => {
    const profile = DEMO_PROFILES.find(p => p.id === profileId) || DEMO_PROFILES[0];
    setLoading(true);
    await login(profile.email, 'passcode');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col justify-between p-6 sm:p-10 relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Top Brand */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold tracking-widest text-[#D4AF37]">
            KRATOS
          </span>
          <span className="text-[10px] font-mono bg-[#D4AF37]/15 text-[#D4AF37] px-2 py-0.5 rounded border border-[#D4AF37]/30 font-bold uppercase">
            Personal CFO
          </span>
        </div>

        <div className="text-xs font-mono text-[#737373]">
          Tier-1 Sovereign Encryption
        </div>
      </div>

      {/* Center Auth Card */}
      <div className="w-full max-w-md mx-auto my-auto z-10 py-8">
        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-[#242424] shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mx-auto mb-3">
              <span className="material-symbols-outlined text-[24px]">lock</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#F5F5F5]">
              Secure Executive Entry
            </h2>
            <p className="text-xs text-[#A3A3A3]">
              Access your consolidated wealth portfolio and AI Chief Financial Officer.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono text-[#A3A3A3] uppercase mb-1">
                Executive Identifier
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-4 py-3 text-xs text-[#F5F5F5] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#A3A3A3] uppercase mb-1">
                Sovereign Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={e => setPasscode(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-4 py-3 text-xs text-[#F5F5F5] focus:outline-none font-mono"
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-[#A3A3A3]">
                <input
                  type="checkbox"
                  checked={rememberTrust}
                  onChange={e => setRememberTrust(e.target.checked)}
                  className="rounded border-[#333333] bg-[#141414] text-[#D4AF37] focus:ring-0"
                />
                <span>Remember Device Trust</span>
              </label>
              <button
                type="button"
                onClick={() => setIsRequestModalOpen(true)}
                className="text-[#D4AF37] hover:text-[#F5E6AD] font-mono text-[11px]"
              >
                Request Access
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)] active:scale-98 mt-2"
            >
              {loading ? 'Authenticating...' : 'Enter Sovereign OS'}
            </button>
          </form>

          {/* 1-Click Demo Profiles */}
          <div className="pt-4 border-t border-[#1F1F1F] space-y-2.5">
            <span className="text-[10px] font-mono text-[#737373] uppercase tracking-widest block text-center">
              1-Click Demo Executive Accounts
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handle1ClickLogin('usr_cfo_01')}
                className="p-2.5 rounded-lg bg-[#141414] hover:bg-[#1C1C1C] border border-[#262626] text-left transition-colors flex items-center gap-2"
              >
                <img src={DEMO_PROFILES[0].avatarUrl} alt="CFO" className="w-7 h-7 rounded-full object-cover" />
                <div className="truncate">
                  <div className="text-xs font-bold text-[#F5F5F5] truncate">Mohammed (CFO)</div>
                  <span className="text-[9px] font-mono text-[#D4AF37]">$42.8M Portfolio</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handle1ClickLogin('usr_admin_02')}
                className="p-2.5 rounded-lg bg-[#141414] hover:bg-[#1C1C1C] border border-[#262626] text-left transition-colors flex items-center gap-2"
              >
                <img src={DEMO_PROFILES[1].avatarUrl} alt="Admin" className="w-7 h-7 rounded-full object-cover" />
                <div className="truncate">
                  <div className="text-xs font-bold text-[#F5F5F5] truncate">Ebie (Admin)</div>
                  <span className="text-[9px] font-mono text-[#10B981]">₹12.4L Net Worth</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#525252] pt-4 z-10 gap-2">
        <span>© 2026 KRATOS Private Wealth Management Inc.</span>
        <span>Strict Spec-Driven API Architecture</span>
      </div>

      {/* Private Access Request Modal */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel w-full max-w-md rounded-xl p-6 sm:p-8 border border-[#262626] shadow-2xl relative space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#1F1F1F]">
              <h3 className="font-serif text-lg font-bold text-[#F5F5F5]">
                Request Private Wealth Access
              </h3>
              <button
                onClick={() => {
                  setIsRequestModalOpen(false);
                  setRequestSubmitted(false);
                }}
                className="text-[#737373] hover:text-[#F5F5F5]"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {!requestSubmitted ? (
              <form
                onSubmit={e => {
                  e.preventDefault();
                  setRequestSubmitted(true);
                }}
                className="space-y-3 pt-2"
              >
                <div>
                  <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                    Full Legal Name / Entity
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alexander Vance"
                    className="w-full bg-[#121212] border border-[#282828] rounded-lg px-3 py-2 text-xs text-[#F5F5F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                    Institutional Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="a.vance@vanceholdings.ch"
                    className="w-full bg-[#121212] border border-[#282828] rounded-lg px-3 py-2 text-xs text-[#F5F5F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                    Estimated AUM Tier
                  </label>
                  <select className="w-full bg-[#121212] border border-[#282828] rounded-lg px-3 py-2 text-xs text-[#F5F5F5] focus:outline-none">
                    <option>$10M - $50M</option>
                    <option>$50M - $250M</option>
                    <option>$250M+</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full mt-3 py-2.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase hover:bg-[#F5E6AD] transition-colors"
                >
                  Submit Application
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-2">
                <span className="material-symbols-outlined text-[#10B981] text-[32px]">verified</span>
                <h4 className="font-serif text-base font-bold text-[#F5F5F5]">Application Encrypted</h4>
                <p className="text-xs text-[#A3A3A3]">
                  Reference: REQ-PVT-2026-8891. Managing Partners will verify credentials within 24 hours.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
