import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { ChatMessage } from '../../types/api';

interface ActionCardData {
  title: string;
  amount: number;
  category: string;
  type: 'OUTFLOW' | 'INFLOW';
  account: string;
  isExecuted?: boolean;
}

export const AICFOView: React.FC = () => {
  const { currency, setActiveTab } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [actionCards, setActionCards] = useState<Record<string, ActionCardData>>({});
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [executingId, setExecutingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Add an expense of ₹4,500 for Flight Tickets to Bangalore',
    'Add an expense of ₹14,200 for Monthly Groceries from HDFC',
    'What are my total fixed commitments this month?',
    'How can I optimize tax on ₹45,000 monthly rent?',
    'Simulate saving ₹50,000 extra this month',
  ];

  useEffect(() => {
    // Initial welcome message from AI CFO
    setMessages([
      {
        id: 'msg_init_01',
        role: 'ASSISTANT',
        headline: 'KRATOS INTELLIGENCE (INR ₹)',
        text: `Good day, Afsal. I am actively monitoring your monthly cash flow, liquidity reserves, and scheduled fixed commitments. You can ask me financial advisory questions or simply type any expense/income in natural language (e.g. "Add an expense of ₹3,500 for Flight Tickets") and I'll extract and log it for you.`,
        timestamp: 'Just now',
        breakdownData: [
          { label: 'AUGUST RUN RATE', value: 'OPTIMAL', amount: 99900, type: 'NEUTRAL' },
          { label: 'NET SAVINGS RATE', value: '70.2%', amount: 235100, type: 'INCREASE' },
        ],
        recommendation: {
          type: 'OPTIMIZATION_READY',
          summary: 'Section 10(13A) HRA exemption optimization detected for your ₹45,000 monthly rent. Potential tax saving: ~₹1,15,200/yr.',
          confirmButtonText: 'VIEW TAX ANALYSIS',
          cancelButtonText: 'DISMISS',
        },
        suggestedFollowUps: [
          'Add an expense of ₹4,500 for Flight Tickets to Bangalore',
          'What are my total fixed commitments this month?',
          'How much can I safely deploy into investments?',
        ],
      },
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Natural Language Parser Helper
  const parseExpenseIntent = (text: string): ActionCardData | null => {
    const lower = text.toLowerCase();
    const hasExpenseIntent =
      lower.includes('add') ||
      lower.includes('expense') ||
      lower.includes('spent') ||
      lower.includes('paid') ||
      lower.includes('bill') ||
      lower.includes('cost');

    if (!hasExpenseIntent) return null;

    // Extract amount
    const amtMatch = text.match(/(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)/i);
    let amount = 0;
    if (amtMatch) {
      amount = parseFloat(amtMatch[1].replace(/,/g, ''));
    }
    if (!amount || isNaN(amount) || amount <= 0) {
      amount = 2500;
    }

    // Determine category
    let category = 'GENERAL';
    if (lower.includes('flight') || lower.includes('travel') || lower.includes('fuel') || lower.includes('uber') || lower.includes('cab')) {
      category = 'TRANSPORT';
    } else if (lower.includes('dinner') || lower.includes('lunch') || lower.includes('food') || lower.includes('restaurant') || lower.includes('zomato') || lower.includes('swiggy')) {
      category = 'DINING';
    } else if (lower.includes('grocery') || lower.includes('supermarket') || lower.includes('provisions')) {
      category = 'GROCERIES';
    } else if (lower.includes('rent') || lower.includes('housing') || lower.includes('maintenance')) {
      category = 'HOUSING';
    } else if (lower.includes('wifi') || lower.includes('broadband') || lower.includes('electricity') || lower.includes('utility')) {
      category = 'UTILITIES';
    } else if (lower.includes('staff') || lower.includes('salary') || lower.includes('maid')) {
      category = 'STAFF';
    }

    // Extract title
    let title = text
      .replace(/add\s+(?:an?\s+)?(?:expense\s+)?(?:of\s+)?/i, '')
      .replace(/(?:₹|rs\.?|inr)?\s*[\d,]+(?:\.\d+)?/i, '')
      .replace(/for\s+/i, '')
      .replace(/from\s+hdfc/i, '')
      .replace(/from\s+icici/i, '')
      .replace(/from\s+sbi/i, '')
      .trim();

    if (!title || title.length < 2) {
      title = 'Expense Entry';
    }

    // Capitalize words
    title = title.charAt(0).toUpperCase() + title.slice(1);

    const account = lower.includes('icici')
      ? 'ICICI Bank - Wealth Reserve'
      : lower.includes('sbi')
      ? 'SBI - Sovereign Fixed Reserve'
      : 'HDFC Bank - Primary Operating';

    return {
      title,
      amount,
      category,
      type: 'OUTFLOW',
      account,
      isExecuted: false,
    };
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const msgId = `usr_${Date.now()}`;
    const userMsg: ChatMessage = {
      id: msgId,
      role: 'USER',
      text: query,
      timestamp: 'Just now',
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    const parsedAction = parseExpenseIntent(query);
    const replyId = `msg_resp_${Date.now()}`;

    if (parsedAction) {
      setActionCards(prev => ({ ...prev, [replyId]: parsedAction }));
    }

    setTimeout(() => {
      let responseText = '';
      let headline = 'AI CFO ADVISORY';
      let followUps = [
        'What are my total fixed commitments this month?',
        'How can I optimize tax on ₹45,000 monthly rent?',
        'Add an expense of ₹14,200 for Monthly Groceries',
      ];

      if (parsedAction) {
        headline = 'ACTION RECOGNIZED • EXPENSE READY';
        responseText = `I have parsed your request to record an expense for "${parsedAction.title}" of ${formatCurrency(
          parsedAction.amount,
          currency
        )} under ${parsedAction.category} from your ${parsedAction.account}. Review the details below and click Confirm to record it to the ledger.`;
      } else if (query.toLowerCase().includes('fixed') || query.toLowerCase().includes('commitment')) {
        headline = 'FIXED RUN RATE REVIEW';
        responseText = `Your current fixed monthly recurring commitments total ₹1,00,700 across 5 active items (House Rent: ₹45k, Car EMI: ₹28.5k, Staff: ₹18k, Health Insurance: ₹6.2k, Utilities: ₹3.5k). Your liquid reserves cover over 4.8 months of fixed baseline burn.`;
        followUps = ['Manage Fixed Bills', 'Simulate saving ₹50,000 extra this month'];
      } else if (query.toLowerCase().includes('tax') || query.toLowerCase().includes('rent')) {
        headline = 'TAX HARVESTING & EXEMPTION';
        responseText = `Under Section 10(13A), paying ₹45,000 monthly rent enables an HRA deduction of ~₹3,84,000/yr. Ensure landlord PAN is captured and rent receipts are filed. Additionally, maxing Section 80C (₹1.5L) and Section 80D (₹25k) saves ~₹54,000 in personal tax.`;
      } else {
        headline = 'FINANCIAL ANALYSIS';
        responseText = `Analyzing your August financial metrics: Monthly Inflow is ₹3,35,000 against Outflows of ₹99,900, yielding a Net Monthly Savings of ₹2,35,100 (70.2% savings rate). Your liquid position across HDFC, ICICI, and SBI is exceptionally strong.`;
      }

      const aiMsg: ChatMessage = {
        id: replyId,
        role: 'ASSISTANT',
        headline,
        text: responseText,
        timestamp: 'Just now',
        suggestedFollowUps: followUps,
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleConfirmAction = async (msgId: string) => {
    const card = actionCards[msgId];
    if (!card || card.isExecuted) return;

    setExecutingId(msgId);
    try {
      await api.createTransaction({
        title: card.title,
        category: card.category,
        amount: card.amount,
        type: card.type,
        account: card.account,
        notes: 'Added via AI CFO Assistant Chat',
      });

      setActionCards(prev => ({
        ...prev,
        [msgId]: { ...prev[msgId], isExecuted: true },
      }));
    } catch (err: any) {
      alert(err.message || 'Failed to record transaction');
    } finally {
      setExecutingId(null);
    }
  };

  return (
    <div className="h-[calc(100dvh-11rem)] sm:h-[calc(100dvh-9.5rem)] lg:h-[calc(100vh-8.5rem)] min-h-[480px] flex flex-col lg:flex-row gap-6 pb-2 sm:pb-4">
      {/* Main Chat Container */}
      <div className="flex-1 glass-panel rounded-xl flex flex-col h-full overflow-hidden border border-[#242424]">
        {/* Chat Header */}
        <div className="p-3.5 sm:p-4 border-b border-[#1F1F1F] flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-sm sm:text-base font-bold text-[#F5F5F5]">
                  Personal CFO — Strategic Intelligence
                </h3>
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              </div>
              <span className="text-[10px] font-mono text-[#737373] block">
                Autonomous Natural Language Financial Engine (INR ₹)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="text-xs font-mono text-[#A3A3A3] hover:text-[#D4AF37] px-2.5 py-1 rounded bg-[#181818] border border-[#262626] transition-colors"
            >
              Dashboard
            </button>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 bg-[#121212] border-b border-[#1F1F1F] overflow-x-auto no-scrollbar flex items-center gap-2">
          <span className="text-[9px] font-mono text-[#737373] uppercase shrink-0">Try Asking:</span>
          {quickPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              className="text-[10px] sm:text-[11px] font-mono px-3 py-1 rounded-full bg-[#181818] hover:bg-[#222222] border border-[#262626] text-[#A3A3A3] hover:text-[#D4AF37] whitespace-nowrap transition-colors shrink-0"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-3.5 sm:p-6 overflow-y-auto space-y-4 sm:space-y-6">
          {messages.map(msg => {
            const isUser = msg.role === 'USER';
            const actionCard = actionCards[msg.id];

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto justify-end' : ''}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[16px]">psychology</span>
                  </div>
                )}

                <div
                  className={`p-4 sm:p-5 rounded-xl ${
                    isUser
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs sm:text-sm max-w-[85%] sm:max-w-lg shadow-md'
                      : 'bg-[#141414] border border-[#242424] text-[#F5F5F5] text-xs sm:text-sm flex-1 space-y-3'
                  }`}
                >
                  {!isUser && msg.headline && (
                    <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-widest pb-1 border-b border-[#1F1F1F]">
                      <span>{msg.headline}</span>
                      <span className="text-[#737373] font-normal">{msg.timestamp}</span>
                    </div>
                  )}

                  <p className="leading-relaxed text-xs sm:text-sm">{msg.text}</p>

                  {/* ACTION CARD FOR NATURAL LANGUAGE TRANSACTION */}
                  {actionCard && (
                    <div className="p-3.5 rounded-xl bg-[#181818] border border-[#2D2D2D] space-y-2.5 mt-2 animate-fadeIn">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-red-950/60 text-red-400 border border-red-800/40 uppercase">
                          Action Detected: Record Expense
                        </span>
                        <span className="text-[10px] font-mono text-[#D4AF37] font-bold">
                          {formatCurrency(actionCard.amount, currency)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-[#A3A3A3] pt-1">
                        <div>
                          <span className="text-[#737373] block text-[9px]">TITLE:</span>
                          <span className="text-[#F5F5F5] font-bold">{actionCard.title}</span>
                        </div>
                        <div>
                          <span className="text-[#737373] block text-[9px]">CATEGORY:</span>
                          <span className="text-[#D4AF37] font-bold">{actionCard.category}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[#737373] block text-[9px]">ACCOUNT:</span>
                          <span className="text-[#F5F5F5]">{actionCard.account}</span>
                        </div>
                      </div>

                      <div className="pt-1">
                        {actionCard.isExecuted ? (
                          <div className="p-2 rounded-lg bg-emerald-950/50 border border-emerald-800/50 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5 justify-center">
                            <span className="material-symbols-outlined text-[16px]">check_circle</span>
                            <span>Recorded to Ledger & Database!</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleConfirmAction(msg.id)}
                            disabled={executingId === msg.id}
                            className="w-full py-2 px-3 rounded-lg bg-[#EF4444] text-white font-bold text-xs font-mono uppercase tracking-wider hover:bg-red-500 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.3)] active:scale-98"
                          >
                            {executingId === msg.id ? (
                              <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                              <span className="material-symbols-outlined text-[16px]">add_task</span>
                            )}
                            <span>{executingId === msg.id ? 'Recording...' : 'Confirm & Add to Ledger'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Suggested Follow Up Prompts */}
                  {!isUser && msg.suggestedFollowUps && (
                    <div className="pt-2 border-t border-[#1F1F1F] flex flex-wrap gap-1.5">
                      {msg.suggestedFollowUps.map((fu, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(fu)}
                          className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#181818] hover:bg-[#222222] border border-[#262626] text-[#A3A3A3] hover:text-[#D4AF37] transition-colors text-left"
                        >
                          → {fu}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 items-center">
              <div className="w-7 h-7 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                <span className="material-symbols-outlined text-[15px] animate-spin">sync</span>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#141414] border border-[#242424] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-[#1F1F1F] bg-[#121212]">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <div className="flex-1 relative flex items-center bg-[#181818] border border-[#282828] focus-within:border-[#D4AF37]/50 rounded-lg px-3.5 py-2.5 transition-colors">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder='Type any expense (e.g. "Add expense ₹3,500 for Flight") or financial question...'
                className="w-full bg-transparent text-xs sm:text-sm text-[#F5F5F5] placeholder-[#525252] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={!input.trim()}
              className="w-10 h-10 rounded-lg bg-[#D4AF37] disabled:opacity-30 disabled:cursor-not-allowed text-[#0A0A0A] flex items-center justify-center hover:bg-[#F5E6AD] transition-all shadow-[0_0_12px_rgba(212,175,55,0.2)] shrink-0 active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px] font-bold">arrow_upward</span>
            </button>
          </form>
        </div>
      </div>

      {/* Right Intelligence Sidebar */}
      <div className="hidden lg:flex w-80 glass-panel rounded-xl p-5 flex-col justify-between overflow-y-auto no-scrollbar border border-[#242424]">
        <div>
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1F1F1F]">
            <span className="material-symbols-outlined text-[#D4AF37] text-[20px]">tune</span>
            <h4 className="font-serif text-sm font-bold text-[#F5F5F5]">AI CFO Capabilities</h4>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
              <div className="text-[#D4AF37] font-bold">Natural Language Logging</div>
              <p className="text-[11px] text-[#A3A3A3] font-sans">
                Type any expense or income in plain English to automatically extract amounts, categories, and accounts.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
              <div className="text-[#10B981] font-bold">Indian Tax Planning</div>
              <p className="text-[11px] text-[#A3A3A3] font-sans">
                Section 10(13A) HRA, Section 80C, 80D deductions, and tax-loss harvesting advisory.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
              <div className="text-[#3B82F6] font-bold">Fixed Outflow Simulation</div>
              <p className="text-[11px] text-[#A3A3A3] font-sans">
                Simulate rent changes, new loan EMIs, or staff adjustments against monthly cash surplus.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#1F1F1F]">
          <div className="p-3 rounded-lg bg-[#10B981]/10 border border-[#10B981]/20 text-[11px] font-mono text-[#10B981] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
            <span>Live Connected to Neon DB (INR ₹)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
