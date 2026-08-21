import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/apiService';
import { TransactionType, CurrencyCode } from '../../types/api';

export const NewTransactionModal: React.FC = () => {
  const { currency, isNewTxModalOpen, setIsNewTxModalOpen } = useAuth();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('INVESTMENT');
  const [account, setAccount] = useState('Morgan Stanley Institutional');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('OUTFLOW');
  const [loading, setLoading] = useState(false);

  if (!isNewTxModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;

    setLoading(true);
    const numAmount = Math.abs(parseFloat(amount)) * (type === 'OUTFLOW' ? -1 : 1);

    await api.createTransaction({
      title,
      category,
      account,
      amount: numAmount,
      currency: currency as CurrencyCode,
      type,
      status: 'COMPLETED',
      rawDate: new Date().toISOString(),
      icon: type === 'INFLOW' ? 'payments' : category === 'REAL_ESTATE' ? 'real_estate_agent' : 'receipt_long'
    });

    setLoading(false);
    setIsNewTxModalOpen(false);
    // Reload view if needed
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-lg rounded-xl p-6 border border-[#2A2A2A] shadow-2xl relative">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-[#1F1F1F]">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#F5F5F5]">Log Financial Entry</h3>
            <p className="text-xs text-[#A3A3A3] mt-0.5">Records transaction and updates sovereign ledger</p>
          </div>
          <button
            onClick={() => setIsNewTxModalOpen(false)}
            className="text-[#737373] hover:text-[#F5F5F5] p-1.5 rounded-lg hover:bg-[#1C1C1C]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {/* Type Selector */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#141414] rounded-lg border border-[#242424]">
            <button
              type="button"
              onClick={() => setType('OUTFLOW')}
              className={`py-2 rounded-md text-xs font-mono font-bold transition-all ${
                type === 'OUTFLOW'
                  ? 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40'
                  : 'text-[#737373] hover:text-[#F5F5F5]'
              }`}
            >
              Outflow (Expense / Call)
            </button>
            <button
              type="button"
              onClick={() => setType('INFLOW')}
              className={`py-2 rounded-md text-xs font-mono font-bold transition-all ${
                type === 'INFLOW'
                  ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40'
                  : 'text-[#737373] hover:text-[#F5F5F5]'
              }`}
            >
              Inflow (Dividend / Revenue)
            </button>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-[#A3A3A3] uppercase mb-1">
              Title / Counterparty
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Dividend: Apple Inc. or Private Aviation Q4"
              className="w-full bg-[#141414] border border-[#262626] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] placeholder-[#525252] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-[#A3A3A3] uppercase mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-[#141414] border border-[#262626] focus:border-[#D4AF37] rounded-lg px-3 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
              >
                <option value="INVESTMENT">Investment</option>
                <option value="DIVIDEND">Dividend</option>
                <option value="REAL_ESTATE">Real Estate</option>
                <option value="CAPITAL_CALL">Capital Call</option>
                <option value="TRANSPORT">Transport & Aviation</option>
                <option value="HOUSING">Housing & Estate</option>
                <option value="DINING">Dining & Hospitality</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#A3A3A3] uppercase mb-1">
                Amount ({currency})
              </label>
              <input
                type="number"
                step="any"
                required
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="42500"
                className="w-full bg-[#141414] border border-[#262626] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] placeholder-[#525252] focus:outline-none font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-[#A3A3A3] uppercase mb-1">
              Account / Escrow
            </label>
            <input
              type="text"
              value={account}
              onChange={e => setAccount(e.target.value)}
              className="w-full bg-[#141414] border border-[#262626] focus:border-[#D4AF37] rounded-lg px-3.5 py-2.5 text-xs text-[#F5F5F5] focus:outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1F1F1F]">
            <button
              type="button"
              onClick={() => setIsNewTxModalOpen(false)}
              className="px-4 py-2 rounded-lg text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider hover:bg-[#F5E6AD] transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)] disabled:opacity-50"
            >
              {loading ? 'Recording...' : 'Commit to Ledger'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
