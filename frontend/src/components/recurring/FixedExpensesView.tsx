import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency, FixedExpenseItem } from '../../services/apiService';

export const FixedExpensesView: React.FC = () => {
  const { currency, setIsAddFixedExpenseOpen } = useAuth();
  const [fixedExpenses, setFixedExpenses] = useState<FixedExpenseItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadData = () => {
    setLoading(true);
    api.getFixedExpenses()
      .then(res => {
        setFixedExpenses(Array.isArray(res?.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setFixedExpenses([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this fixed recurring expense?')) return;
    setDeletingId(id);
    try {
      await api.deleteFixedExpense(id);
      loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete fixed expense');
    } finally {
      setDeletingId(null);
    }
  };

  const totalMonthlyFixed = fixedExpenses
    .filter(e => e.isActive)
    .reduce((acc, e) => acc + e.amount, 0);

  const totalAnnualFixed = totalMonthlyFixed * 12;

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-[#D4AF37] text-[18px]">autorenew</span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A3A3A3] font-semibold">
              Monthly Recurring Schedule
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Fixed Monthly Expenses
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Standing commitments, house rent, EMIs, utilities, and scheduled household outflows.
          </p>
        </div>

        <button
          onClick={() => setIsAddFixedExpenseOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-98"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          <span>Add Fixed Expense</span>
        </button>
      </div>

      {/* Monthly Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1">
          <span className="text-[10px] font-mono text-[#A3A3A3] uppercase">
            Total Monthly Fixed Burden
          </span>
          <div className="font-serif text-2xl font-bold text-[#EF4444]">
            {formatCurrency(totalMonthlyFixed, currency)}
          </div>
          <span className="text-[10px] font-mono text-[#737373] block">
            {fixedExpenses.length} active recurring commitments
          </span>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1">
          <span className="text-[10px] font-mono text-[#A3A3A3] uppercase">
            Projected Annual Outflow
          </span>
          <div className="font-serif text-2xl font-bold text-[#D4AF37]">
            {formatCurrency(totalAnnualFixed, currency)}
          </div>
          <span className="text-[10px] font-mono text-[#737373] block">
            12-month baseline commitment
          </span>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1">
          <span className="text-[10px] font-mono text-[#A3A3A3] uppercase">
            Currency Standard
          </span>
          <div className="font-serif text-2xl font-bold text-[#10B981]">
            INR (₹)
          </div>
          <span className="text-[10px] font-mono text-[#737373] block">
            Single persistent Neon DB
          </span>
        </div>
      </div>

      {/* Fixed Expenses Schedule Table */}
      <div className="glass-panel rounded-xl border border-[#242424] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#1F1F1F] flex items-center justify-between">
          <h3 className="font-serif text-base font-bold text-[#F5F5F5]">
            Active Fixed Expense Registry
          </h3>
          <span className="text-[11px] font-mono text-[#A3A3A3]">
            Auto-calculated into each month's financial review
          </span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs font-mono text-[#737373]">
            Loading fixed recurring commitments...
          </div>
        ) : fixedExpenses.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <span className="material-symbols-outlined text-[36px] text-[#737373]">
              event_available
            </span>
            <p className="text-xs text-[#A3A3A3]">No fixed monthly expenses recorded yet.</p>
            <button
              onClick={() => setIsAddFixedExpenseOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#D4AF37] text-black font-bold text-xs"
            >
              Add First Fixed Expense
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#121212] border-b border-[#242424] text-[#737373] uppercase text-[10px]">
                <tr>
                  <th className="p-3.5 sm:p-4">Expense Title</th>
                  <th className="p-3.5 sm:p-4">Category</th>
                  <th className="p-3.5 sm:p-4">Payee / Provider</th>
                  <th className="p-3.5 sm:p-4">Due Date</th>
                  <th className="p-3.5 sm:p-4 text-right">Monthly Amount</th>
                  <th className="p-3.5 sm:p-4 text-center">Status</th>
                  <th className="p-3.5 sm:p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                {fixedExpenses.map(item => (
                  <tr key={item.id} className="hover:bg-[#141414] transition-colors">
                    <td className="p-3.5 sm:p-4 font-bold text-[#F5F5F5]">
                      {item.title}
                    </td>
                    <td className="p-3.5 sm:p-4">
                      <span className="px-2 py-0.5 rounded bg-[#1E1E1E] border border-[#2D2D2D] text-[10px] text-[#D4AF37]">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-3.5 sm:p-4 text-[#A3A3A3]">
                      {item.payee || item.title}
                    </td>
                    <td className="p-3.5 sm:p-4 text-[#A3A3A3]">
                      Day {item.dueDayOfMonth} of every month
                    </td>
                    <td className="p-3.5 sm:p-4 text-right font-bold text-[#EF4444]">
                      {formatCurrency(item.amount, currency)}
                    </td>
                    <td className="p-3.5 sm:p-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        item.isActive
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {item.isActive ? 'ACTIVE' : 'PAUSED'}
                      </span>
                    </td>
                    <td className="p-3.5 sm:p-4 text-right">
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                        className="text-[#737373] hover:text-red-400 p-1 rounded transition-colors"
                        title="Delete fixed expense"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
