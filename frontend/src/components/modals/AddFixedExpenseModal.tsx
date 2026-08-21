import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/apiService';

export const AddFixedExpenseModal: React.FC<{ onFixedExpenseAdded?: () => void }> = ({ onFixedExpenseAdded }) => {
  const { isAddFixedExpenseOpen, setIsAddFixedExpenseOpen } = useAuth();

  const [title, setTitle] = useState('');
  const [payee, setPayee] = useState('');
  const [category, setCategory] = useState('HOUSING');
  const [customCategory, setCustomCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDayOfMonth, setDueDayOfMonth] = useState('5');
  const [autoPay, setAutoPay] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isAddFixedExpenseOpen) return null;

  const categories = [
    'HOUSING',
    'TRANSPORT',
    'UTILITIES',
    'STAFF',
    'INSURANCE',
    'SUBSCRIPTIONS',
    'EDUCATION',
    'LOAN_EMI',
    'CUSTOM',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a fixed expense title.');
      return;
    }
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      setError('Please enter a valid monthly amount in ₹.');
      return;
    }
    const day = parseInt(dueDayOfMonth);
    if (isNaN(day) || day < 1 || day > 31) {
      setError('Due day of month must be between 1 and 31.');
      return;
    }

    setLoading(true);
    setError(null);

    const finalCategory = category === 'CUSTOM' ? (customCategory.trim() || 'FIXED_BILLS') : category;

    try {
      await api.createFixedExpense({
        title: title.trim(),
        payee: payee.trim() || title.trim(),
        category: finalCategory.toUpperCase(),
        amount: amt,
        dueDayOfMonth: day,
        autoPay,
      });

      setTitle('');
      setPayee('');
      setAmount('');
      setCustomCategory('');
      setIsAddFixedExpenseOpen(false);
      if (onFixedExpenseAdded) onFixedExpenseAdded();
    } catch (err: any) {
      setError(err.message || 'Failed to create fixed recurring expense.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="glass-panel w-full max-w-lg rounded-2xl border border-[#2D2D2D] p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#222222] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-[#D4AF37]">
              <span className="material-symbols-outlined text-[20px]">autorenew</span>
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#F5F5F5]">Add Fixed Monthly Expense</h2>
              <p className="text-[11px] text-[#A3A3A3]">Schedule recurring monthly rent, EMI, utilities & bills</p>
            </div>
          </div>
          <button
            onClick={() => setIsAddFixedExpenseOpen(false)}
            className="text-[#737373] hover:text-[#F5F5F5] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-950/40 border border-red-800/60 rounded-lg text-red-300 text-xs flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">error</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
              Expense Name / Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. House Rent, Car EMI, Electricity & Gas, Fiber WiFi"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
            />
          </div>

          {/* Amount in INR */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
              Monthly Fixed Amount (INR ₹) *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#D4AF37]">
                ₹
              </span>
              <input
                type="number"
                step="any"
                required
                placeholder="45000"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg pl-8 pr-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono font-bold"
              />
            </div>
          </div>

          {/* Payee & Due Day */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
                Payee / Provider
              </label>
              <input
                type="text"
                placeholder="e.g. Landlord, HDFC Bank"
                value={payee}
                onChange={e => setPayee(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
                Due Day of Month (1-31)
              </label>
              <input
                type="number"
                min="1"
                max="31"
                required
                value={dueDayOfMonth}
                onChange={e => setDueDayOfMonth(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          {category === 'CUSTOM' && (
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
                Custom Category Name
              </label>
              <input
                type="text"
                placeholder="e.g. Gym Membership, Cloud Storage"
                value={customCategory}
                onChange={e => setCustomCategory(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
              />
            </div>
          )}

          {/* Auto Pay Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="autopay-check"
              checked={autoPay}
              onChange={e => setAutoPay(e.target.checked)}
              className="w-4 h-4 rounded bg-[#121212] border-[#282828] text-[#D4AF37] focus:ring-0"
            />
            <label htmlFor="autopay-check" className="text-xs text-[#A3A3A3] cursor-pointer">
              Auto-Debit / Standing Instruction Active
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAddFixedExpenseOpen(false)}
              className="flex-1 py-2.5 rounded-lg border border-[#2D2D2D] hover:bg-[#1C1C1C] text-xs font-mono text-[#A3A3A3] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] active:scale-98 flex items-center justify-center gap-2"
            >
              {loading && <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>}
              <span>{loading ? 'Scheduling...' : 'Save Fixed Expense'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
