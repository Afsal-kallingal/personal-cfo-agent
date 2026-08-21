import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { WealthGoal, UpcomingCommitment } from '../../types/api';

export const PlanningView: React.FC = () => {
  const { currency } = useAuth();
  const [goals, setGoals] = useState<WealthGoal[]>([]);
  const [commitments, setCommitments] = useState<UpcomingCommitment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.getGoals(),
      api.getUpcomingCommitments()
    ]).then(([gRes, cRes]) => {
      setGoals(Array.isArray(gRes?.data) ? gRes.data : []);
      setCommitments(Array.isArray(cRes?.data) ? cRes.data : []);
      setLoading(false);
    }).catch(() => {
      setGoals([]);
      setCommitments([]);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Planning, Goals & Commitments
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Sovereign milestones, private equity capital calls, and liability amortizations.
          </p>
        </div>
      </div>

      {/* Strategic Goals Grid */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F5F5F5]">Wealth Milestones</h3>
          <span className="text-[11px] sm:text-xs font-mono text-[#737373]">Active Targets</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goals.map(goal => (
            <div key={goal.id} className="glass-panel p-4 sm:p-6 rounded-xl space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className="text-[10px] font-mono text-[#737373] uppercase">
                    {goal.category}
                  </span>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5] mt-0.5">
                    {goal.name}
                  </h4>
                  {goal.subtitle && (
                    <p className="text-xs text-[#A3A3A3] mt-0.5">{goal.subtitle}</p>
                  )}
                </div>

                <span className="text-xs font-mono font-bold text-[#10B981] bg-[#10B981]/15 px-2 py-0.5 rounded border border-[#10B981]/30 shrink-0">
                  {goal.progressPct}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="w-full h-2.5 rounded-full bg-[#181818] border border-[#242424] overflow-hidden">
                  <div
                    style={{ width: `${goal.progressPct}%`, backgroundColor: goal.color }}
                    className="h-full rounded-full transition-all duration-500"
                  ></div>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between text-xs font-mono gap-0.5 sm:gap-0">
                  <span className="text-[#A3A3A3]">
                    Current: {formatCurrency(goal.currentAmount, currency)}
                  </span>
                  <span className="text-[#F5F5F5] font-bold">
                    Target: {formatCurrency(goal.targetAmount, currency)}
                  </span>
                </div>
              </div>

              {goal.deadline && (
                <div className="flex justify-between items-center pt-2 border-t border-[#1F1F1F] text-[10px] sm:text-[11px] font-mono text-[#737373]">
                  <span>Target Date: {goal.deadline}</span>
                  <span className="text-[#D4AF37]">On Schedule</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Commitments & Capital Calls */}
      <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">
              Upcoming Capital Calls & Obligations
            </h3>
            <p className="text-xs text-[#A3A3A3] mt-0.5">
              Escrow funded and scheduled for execution
            </p>
          </div>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-left text-xs font-mono min-w-[500px]">
            <thead>
              <tr className="border-b border-[#242424] text-[#737373] uppercase tracking-wider">
                <th className="pb-3 font-semibold">Obligation / Call</th>
                <th className="pb-3 font-semibold">Origin Account</th>
                <th className="pb-3 font-semibold">Due Date</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A]">
              {commitments.map(com => (
                <tr key={com.id} className="hover:bg-[#161616] transition-colors">
                  <td className="py-3">
                    <div className="font-sans font-semibold text-xs sm:text-sm text-[#F5F5F5]">
                      {com.title}
                    </div>
                    <span className="text-[10px] text-[#737373]">{com.entity}</span>
                  </td>
                  <td className="py-3 text-[#A3A3A3]">{com.accountOrigin}</td>
                  <td className="py-3 whitespace-nowrap">
                    <span className="text-[#D4AF37] font-bold">{com.dueLabel}</span>
                  </td>
                  <td className="py-3 whitespace-nowrap">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase ${
                      com.isUrgent
                        ? 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30'
                        : 'bg-[#181818] text-[#A3A3A3] border-[#262626]'
                    }`}>
                      {com.status}
                    </span>
                  </td>
                  <td className="py-3 text-right font-bold text-xs sm:text-sm text-[#F5F5F5] whitespace-nowrap">
                    {formatCurrency(com.amount, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
