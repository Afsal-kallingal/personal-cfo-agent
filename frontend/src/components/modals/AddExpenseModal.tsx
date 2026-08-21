import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/apiService';

export const AddExpenseModal: React.FC<{ onExpenseAdded?: () => void }> = ({ onExpenseAdded }) => {
  const { isAddExpenseOpen, setIsAddExpenseOpen } = useAuth();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('HOUSING');
  const [customCategory, setCustomCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('HDFC Bank - Primary Operating');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isAddExpenseOpen) return null;

  const categories = [
    'HOUSING',
    'TRANSPORT',
    'GROCERIES',
    'UTILITIES',
    'DINING',
    'STAFF',
    'INSURANCE',
    'HEALTHCARE',
    'ENTERTAINMENT',
    'SHOPPING',
    'CUSTOM',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter an expense description.');
      return;
    }
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      setError('Please enter a valid expense amount in ₹.');
      return;
    }

    setLoading(true);
    setError(null);

    const finalCategory = category === 'CUSTOM' ? (customCategory.trim() || 'MISCELLANEOUS') : category;

    try {
      await api.createTransaction({
        title: title.trim(),
        category: finalCategory.toUpperCase(),
        amount: amt,
        type: 'OUTFLOW',
        account,
        notes: notes.trim() || undefined,
      });

      setTitle('');
      setAmount('');
      setNotes('');
      setCustomCategory('');
      setIsAddExpenseOpen(false);
      if (onExpenseAdded) onExpenseAdded();
    } catch (err: any) {
      setError(err.message || 'Failed to record expense.');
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
            <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-[#EF4444]">
              <span className="material-symbols-outlined text-[20px]">arrow_downward</span>
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#F5F5F5]">Record New Expense</h2>
              <p className="text-[11px] text-[#A3A3A3]">Add custom monthly expense in Indian Rupees (₹)</p>
            </div>
          </div>
          <button
            onClick={() => setIsAddExpenseOpen(false)}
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
          {/* Title / Description */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
              Expense Description / Custom Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Office Rent, Electricity Bill, Groceries at Nature Basket"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
            />
          </div>

          {/* Amount in INR */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
              Amount (INR ₹) *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#D4AF37]">
                ₹
              </span>
              <input
                type="number"
                step="any"
                required
                placeholder="25000"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg pl-8 pr-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono font-bold"
              />
            </div>
          </div>

          {/* Category */}
          <div className="grid grid-cols-2 gap-3">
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
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
                Payment Account
              </label>
              <select
                value={account}
                onChange={e => setAccount(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3 py-2.5 text-xs text-[#F5F5F5] focus:outline-none font-mono"
              >
                <option value="HDFC Bank - Primary Operating">HDFC Primary Operating</option>
                <option value="ICICI Bank - Wealth Reserve">ICICI Wealth Reserve</option>
                <option value="SBI - Sovereign Fixed Reserve">SBI Treasury Reserve</option>
                <option value="Cash / Other Account">Cash / Other Account</option>
              </select>
            </div>
          </div>

          {/* Custom Category Input if selected */}
          {category === 'CUSTOM' && (
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
                Custom Category Name
              </label>
              <input
                type="text"
                placeholder="e.g. Software Subscriptions, Vehicle Maintenance"
                value={customCategory}
                onChange={e => setCustomCategory(e.target.value)}
                className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
              />
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#A3A3A3] mb-1">
              Notes (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Paid via UPI / Netbanking"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full bg-[#121212] border border-[#282828] focus:border-[#D4AF37] rounded-lg px-3.5 py-2 text-xs text-[#F5F5F5] focus:outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAddExpenseOpen(false)}
              className="flex-1 py-2.5 rounded-lg border border-[#2D2D2D] hover:bg-[#1C1C1C] text-xs font-mono text-[#A3A3A3] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 rounded-lg bg-[#EF4444] text-white font-bold text-xs tracking-wider uppercase hover:bg-red-500 transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)] active:scale-98 flex items-center justify-center gap-2"
            >
              {loading && <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
              <span>{loading ? 'Saving...' : 'Add Expense'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
