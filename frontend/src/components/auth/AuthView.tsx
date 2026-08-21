import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_PROFILES } from '../../services/apiService';

export const AuthView: React.FC = () => {
  const { login, register } = useAuth();
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  // Login State
  const [identifier, setIdentifier] = useState('afsalkallingal7@gmail.com');
  const [passcode, setPasscode] = useState('inapp@281088');

  // Register State
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(identifier, passcode);
    } catch (err: any) {
      setError(err.message || 'Invalid email or passcode. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await register({
        fullName: regFullName,
        email: regEmail,
        password: regPassword,
      });
      setSuccessMsg('Account created successfully! Logging in...');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handle1ClickLogin = async () => {
    setIdentifier('afsalkallingal7@gmail.com');
    setPasscode('inapp@281088');
    setLoading(true);
    setError(null);
    try {
      await login('afsalkallingal7@gmail.com', 'inapp@281088');
    } catch (err: any) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col justify-between p-4 sm:p-10 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Top Header Branding */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold tracking-widest text-[#D4AF37]">
            KRATOS
          </span>
          <span className="text-[10px] font-mono bg-[#D4AF37]/15 text-[#D4AF37] px-2 py-0.5 rounded border border-[#D4AF37]/30 font-bold uppercase">
            Personal CFO (INR ₹)
          </span>
        </div>

        <div className="text-xs font-mono text-[#737373] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
          <span>Live Neon DB</span>
        </div>
      </div>

      {/* Center Authentication Card */}
      <div className="w-full max-w-md mx-auto my-auto z-10 py-6">
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[#242424] shadow-2xl space-y-5">
          {/* Card Title */}
          <div className="text-center space-y-1">
            <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mx-auto mb-2">
              <span className="material-symbols-outlined text-[22px]">
                {authMode === 'LOGIN' ? 'lock' : 'person_add'}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#F5F5F5]">
              {authMode === 'LOGIN' ? 'Executive Access' : 'Create New Account'}
            </h2>
            <p className="text-xs text-[#A3A3A3]">
              {authMode === 'LOGIN'
                ? 'Consolidated Expense, Income & Fixed Recurring OS in INR (₹)'
                : 'Sign up to track monthly expenses, fixed bills & financial goals'}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex bg-[#141414] p-1 rounded-lg border border-[#262626]">
            <button
              type="button"
              onClick={() => {
                setAuthMode('LOGIN');
                setError(null);
              }}
              className={`flex-1 py-2 text-xs font-mono font-bold rounded transition-all ${
                authMode === 'LOGIN'
                  ? 'bg-[#222222] text-[#D4AF37] shadow-sm'
                  : 'text-[#737373] hover:text-[#F5F5F5]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('REGISTER');
                setError(null);
              }}
              className={`flex-1 py-2 text-xs font-mono font-bold rounded transition-all ${
                authMode === 'REGISTER'
                  ? 'bg-[#222222] text-[#D4AF37] shadow-sm'
                  : 'text-[#737373] hover:text-[#F5F5F5]'
              }`}
            >
              Register
            </button>
          </div>

          {/* Alerts */}
          {error && (
            <div className="p-3 bg-red-950/40 border border-red-800/60 rounded-lg text-red-300 text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-950/40 border border-emerald-800/60 rounded-lg text-emerald-300 text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>{successMsg}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {authMode === 'LOGIN' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                  Email / Identifier
                </label>
                <input
                  type="email"
                  required
                  value={identifier}
                  onChange={e => setIdentifier(e.target.value)}
                  className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                  Passcode / Password
                </label>
                <input
                  type="password"
                  required
                  value={passcode}
                  onChange={e => setPasscode(e.target.value)}
                  className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)] active:scale-98 mt-2 flex items-center justify-center gap-2"
              >
                {loading && <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>}
                <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              </button>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Afsal Kallingal"
                  value={regFullName}
                  onChange={e => setRegFullName(e.target.value)}
                  className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={regEmail}
                  onChange={e => setRegEmail(e.target.value)}
                  className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#A3A3A3] uppercase mb-1">
                  Create Password (min 6 chars)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-lg bg-[#10B981] text-[#0A0A0A] font-bold text-xs tracking-wider uppercase hover:bg-[#34D399] transition-all shadow-[0_0_20px_rgba(16,185,129,0.25)] active:scale-98 mt-2 flex items-center justify-center gap-2"
              >
                {loading && <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>}
                <span>{loading ? 'Creating Account...' : 'Create Account & Enter'}</span>
              </button>
            </form>
          )}

          {/* Quick Auto Login for Master User */}
          <div className="pt-3 border-t border-[#1F1F1F]">
            <span className="text-[10px] font-mono text-[#737373] uppercase tracking-widest block text-center mb-2">
              Master Executive Account
            </span>
            <button
              type="button"
              onClick={handle1ClickLogin}
              className="w-full p-2.5 rounded-lg bg-[#141414] hover:bg-[#1C1C1C] border border-[#262626] text-left transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5 truncate">
                <img
                  src={DEMO_PROFILES[0].avatarUrl}
                  alt="Afsal"
                  className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]/40 flex-shrink-0"
                />
                <div className="truncate">
                  <div className="text-xs font-bold text-[#F5F5F5] truncate group-hover:text-[#D4AF37] transition-colors">
                    Afsal Kallingal
                  </div>
                  <span className="text-[10px] font-mono text-[#737373] truncate">
                    afsalkallingal7@gmail.com
                  </span>
                </div>
              </div>
              <span className="text-[9px] font-mono bg-[#D4AF37]/15 text-[#D4AF37] px-2 py-1 rounded border border-[#D4AF37]/30 font-bold flex-shrink-0 ml-2">
                1-CLICK LOGIN
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#525252] pt-2 z-10 gap-1">
        <span>© 2026 KRATOS Personal CFO</span>
        <span>Currency: Indian Rupees (INR ₹)</span>
      </div>
    </div>
  );
};
