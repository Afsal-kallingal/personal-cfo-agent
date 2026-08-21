import {
  ApiResponse,
  DashboardSummaryData,
  CashFlowPoint,
  NetWorthPoint,
  Transaction,
  StrategicInsight,
  MarketScenario,
  FinancialMemoryItem,
  ChatMessage,
  AssetClassHolding,
  WealthForecastData,
  WealthGoal,
  UpcomingCommitment,
  UserProfile,
  CurrencyCode
} from '../types/api';

// Currency formatters and rates
export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£'
};

export const formatCurrency = (amount: number, currency: CurrencyCode = 'USD', compact: boolean = true): string => {
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  if (currency === 'INR') {
    if (compact) {
      if (abs >= 10000000) return `${sign}${symbol}${(abs / 10000000).toFixed(1)}Cr`;
      if (abs >= 100000) return `${sign}${symbol}${(abs / 100000).toFixed(1)}L`;
      if (abs >= 1000) return `${sign}${symbol}${(abs / 1000).toFixed(0)}K`;
    }
    return `${sign}${symbol}${abs.toLocaleString('en-IN')}`;
  }

  if (compact) {
    if (abs >= 1000000000) return `${sign}${symbol}${(abs / 1000000000).toFixed(2)}B`;
    if (abs >= 1000000) return `${sign}${symbol}${(abs / 1000000).toFixed(1)}M`;
    if (abs >= 1000) return `${sign}${symbol}${(abs / 1000).toFixed(0)}k`;
  }
  return `${sign}${symbol}${abs.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
};

const STORAGE_KEYS = {
  TRANSACTIONS: 'kratos_transactions_v1',
  MEMORY: 'kratos_memory_v1',
  INSIGHTS: 'kratos_insights_v1',
  GOALS: 'kratos_goals_v1',
  USER: 'kratos_user_v1',
  CURRENCY: 'kratos_currency_v1'
};

// Initial Seed Data strictly derived from design tokens & screenshots
const DEFAULT_USER: UserProfile = {
  id: 'usr_cfo_01',
  name: 'Mohammed Afsal',
  email: 'mohammed.afsal@kratos.finance',
  role: 'EXECUTIVE_CFO',
  title: 'Chief Financial Officer',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiNa1eI2r3NnzF_ucl64VnIM_exMtP891dDJcTsgQ3nGfxK3KEswXDZK4c2nt_VyzUg9ww6GqJjQfQG6j9Tafl4Vitt27p6wK_HmOZJGtcsn9ELSqiY07aE_000GnCguO-rOgoelswaI_wkbPj3bVcri9nc-g4arwYNamjmLdPcm1Dyuqk1sJtB17Ef0gLTABL1WCOhUFV-AKbgjF5FEwNxQy29tMIVtz2Z6ZMcy6bVNBIH5IOq9O5LA',
  preferredCurrency: 'USD',
  lastLogin: '2026-08-21T07:13:50.000Z',
  securityTier: 'TIER_1_SOVEREIGN'
};

export const DEMO_PROFILES: UserProfile[] = [
  DEFAULT_USER,
  {
    id: 'usr_admin_02',
    name: 'Ebie',
    email: 'ebie.admin@kratos.finance',
    role: 'FAMILY_OFFICE_ADMIN',
    title: 'Admin',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd70YcG0o4bHJMU9H7UnDoyquawUmMUiNrWWmxF7naU7JHa-unu17CXh6YEKZgnhW5mQa6TTr9NXpxYbw_TU1WS6gVznq4FtSwLVAZFPQBl4GLW9mZpDXxTauzGUKbvtrjBcSZaJg6sns7l0x5BkBheKkS1AS7epr51lFk0hkMbGIz2dIInjAUv9eOIx64x1z_vjO4Odgk61RhIXX-ZeAHzM8AJv_YDPecnjUMTu7NLmHHfFAbl0X3-Q',
    preferredCurrency: 'INR',
    lastLogin: '2026-08-21T07:13:50.000Z',
    securityTier: 'TIER_1_SOVEREIGN'
  }
];

const DEFAULT_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_01',
    title: 'Dividend Received: Apple Inc.',
    category: 'DIVIDEND',
    account: 'Morgan Stanley Institutional',
    timestamp: 'Today, 09:41 AM',
    rawDate: '2026-08-21T09:41:00Z',
    amount: 42500,
    currency: 'USD',
    type: 'INFLOW',
    status: 'COMPLETED',
    icon: 'payments'
  },
  {
    id: 'tx_02',
    title: 'Property Acquisition: Alpine Estate',
    category: 'REAL_ESTATE',
    account: 'UBS Sovereign Escrow',
    timestamp: 'Yesterday, 14:30 PM',
    rawDate: '2026-08-20T14:30:00Z',
    amount: -2400000,
    currency: 'USD',
    type: 'OUTFLOW',
    status: 'COMPLETED',
    icon: 'real_estate_agent'
  },
  {
    id: 'tx_03',
    title: 'Portfolio Rebalance Executed',
    category: 'INVESTMENT',
    account: 'Kratos Wealth Core',
    timestamp: 'Oct 24, 11:05 AM',
    rawDate: '2026-10-24T11:05:00Z',
    amount: 0,
    currency: 'USD',
    type: 'NEUTRAL',
    status: 'COMPLETED',
    icon: 'swap_horiz'
  },
  {
    id: 'tx_04',
    title: 'Capital Call: Venture Fund IV',
    category: 'CAPITAL_CALL',
    account: 'Sequoia Capital Prime',
    timestamp: 'Oct 22, 08:00 AM',
    rawDate: '2026-10-22T08:00:00Z',
    amount: -150000,
    currency: 'USD',
    type: 'OUTFLOW',
    status: 'COMPLETED',
    icon: 'call_received'
  },
  {
    id: 'tx_05',
    title: 'Block Trade: Tech Equities',
    category: 'INVESTMENT',
    account: 'Goldman Sachs Prime',
    timestamp: 'Oct 20, 15:45 PM',
    rawDate: '2026-10-20T15:45:00Z',
    amount: 890000,
    currency: 'USD',
    type: 'INFLOW',
    status: 'COMPLETED',
    icon: 'trending_up'
  },
  {
    id: 'tx_06',
    title: 'Dividend Yield Received',
    category: 'DIVIDEND',
    account: 'Global Infra Partners',
    timestamp: 'Oct 18, 10:15 AM',
    rawDate: '2026-10-18T10:15:00Z',
    amount: 4200000,
    currency: 'USD',
    type: 'INFLOW',
    status: 'COMPLETED',
    icon: 'payments'
  },
  {
    id: 'tx_07',
    title: 'Capital Reallocation',
    category: 'INVESTMENT',
    account: 'European Equities Fund',
    timestamp: 'Oct 15, 16:30 PM',
    rawDate: '2026-10-15T16:30:00Z',
    amount: -25000000,
    currency: 'USD',
    type: 'OUTFLOW',
    status: 'COMPLETED',
    icon: 'sync_alt'
  }
];

const DEFAULT_INSIGHTS: StrategicInsight[] = [
  {
    id: 'ins_strat_01',
    type: 'OPPORTUNITY',
    category: 'SECTOR_ALLOCATION',
    title: 'Tech Sector Consolidation',
    description: 'AI models detect favorable entry points in emerging semi-conductor markets following recent regulatory shifts.',
    potentialGain: '+$1.2M',
    confidenceScore: 0.88,
    actionText: 'EXECUTE STRATEGY',
    actionType: 'PORTFOLIO_REBALANCE',
    actionDetails: {
      shiftPercentage: 2.4,
      fromAsset: 'Short-term Municipal Bonds',
      toAsset: 'Global Semiconductor Index Fund',
      projectedAnnualYield: '+$1.2M',
      riskVariance: 'LOW_NEUTRAL'
    }
  },
  {
    id: 'ins_strat_02',
    type: 'RISK_FLAG',
    category: 'MACRO_EXPOSURE',
    title: 'European Real Estate Exposure',
    description: 'Elevated interest rate projections suggest reducing exposure in commercial real estate holdings across the Eurozone.',
    potentialImpact: '-$420K',
    confidenceScore: 0.92,
    actionText: 'REVIEW HOLDINGS',
    actionType: 'PORTFOLIO_HEDGE'
  },
  {
    id: 'ins_strat_03',
    type: 'OPPORTUNITY',
    category: 'FIXED_INCOME',
    title: 'Shift 5% to Fixed Income',
    description: 'Algorithmic analysis suggests reallocating capital to capture current yield curves and mitigate upcoming tech sector volatility.',
    potentialGain: '+$650K',
    confidenceScore: 0.85,
    actionText: 'EXECUTE REALLOCATION',
    actionType: 'FIXED_INCOME_YIELD'
  },
  {
    id: 'ins_strat_04',
    type: 'RISK_FLAG',
    category: 'MARKET_VOLATILITY',
    title: 'Emerging Market Volatility',
    description: 'Macroeconomic indicators flag increased exposure risk in Southeast Asian portfolios over the next 45 days.',
    potentialImpact: '-$180K',
    confidenceScore: 0.79,
    actionText: 'HEDGE POSITIONS',
    actionType: 'DERIVATIVE_HEDGE'
  }
];

const DEFAULT_MEMORY: FinancialMemoryItem[] = [
  {
    id: 'mem_01',
    timestamp: 'TODAY, 09:41 AM',
    title: 'Portfolio Rebalancing Proposed',
    description: 'AI suggested shifting 2% from equities to fixed income based on macro indicators.',
    type: 'PROPOSAL',
    icon: 'psychology'
  },
  {
    id: 'mem_02',
    timestamp: 'OCT 12, 2023',
    title: 'Tax-Loss Harvesting Executed',
    description: 'Automatically realized $45K in losses to offset anticipated Q4 capital gains.',
    type: 'EXECUTION',
    icon: 'check_circle'
  },
  {
    id: 'mem_03',
    timestamp: 'SEP 28, 2023',
    title: 'Municipal Bond Yield Capture',
    description: 'Executed reallocation of $1.2M into AAA tax-exempt municipal bonds at 5.2% yield.',
    type: 'EXECUTION',
    icon: 'account_balance'
  }
];

const DEFAULT_GOALS: WealthGoal[] = [
  {
    id: 'goal_01',
    name: 'Liquid Target Q4',
    category: 'LIQUIDITY_BUFFER',
    targetAmount: 5000000,
    currentAmount: 4100000,
    progressPct: 82,
    deadline: '2026-12-31',
    status: 'ON_TRACK',
    color: '#d4af37'
  },
  {
    id: 'goal_02',
    name: 'Private Equity Allocation',
    category: 'ALTERNATIVE_ASSETS',
    targetAmount: 10000000,
    currentAmount: 4500000,
    progressPct: 45,
    subtitle: 'Deployed 45% of 2023 Vintage',
    status: 'On Track',
    color: '#1565c0'
  },
  {
    id: 'goal_03',
    name: 'Emergency Fund',
    category: 'SECURITY_RESERVE',
    targetAmount: 2000000,
    currentAmount: 1600000,
    progressPct: 80,
    deadline: '2026-11-30',
    status: 'HEALTHY',
    color: '#2e7d32'
  },
  {
    id: 'goal_04',
    name: 'Vacation Villa',
    category: 'REAL_ESTATE',
    targetAmount: 8500000,
    currentAmount: 2975000,
    progressPct: 35,
    deadline: '2027-06-30',
    status: 'ACTIVE_SAVINGS',
    color: '#d4af37'
  }
];

const DEFAULT_COMMITMENTS: UpcomingCommitment[] = [
  {
    id: 'com_01',
    title: 'Capital Call - Fund IV',
    entity: 'Sequoia Global Growth',
    amount: 250000,
    currency: 'USD',
    dueDate: '2026-10-28',
    dueLabel: 'Due Oct 28',
    isUrgent: true,
    status: 'PENDING',
    accountOrigin: 'Treasury Reserve'
  },
  {
    id: 'com_02',
    title: 'Estate Tax Est.',
    entity: 'Internal Revenue Service',
    amount: 85400,
    currency: 'USD',
    dueDate: '2026-11-15',
    dueLabel: 'Due Nov 15',
    isUrgent: false,
    status: 'SCHEDULED',
    accountOrigin: 'Operating Escrow'
  },
  {
    id: 'com_03',
    title: 'Auto Loan',
    entity: 'Porsche Financial Services',
    amount: 15000,
    currency: 'INR',
    dueDate: '2026-08-23',
    dueLabel: 'Aug 23',
    isUrgent: false,
    status: 'SCHEDULED',
    accountOrigin: 'Primary Account'
  },
  {
    id: 'com_04',
    title: 'Mortgage',
    entity: 'JPMorgan Chase Private Bank',
    amount: 45000,
    currency: 'INR',
    dueDate: '2026-08-25',
    dueLabel: 'Aug 25',
    isUrgent: false,
    status: 'SCHEDULED',
    accountOrigin: 'Primary Account'
  }
];

class ApiClient {
  private getStorage<T>(key: string, fallback: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  }

  private setStorage<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage error:', e);
    }
  }

  // Auth Methods
  async getCurrentUser(): Promise<ApiResponse<UserProfile>> {
    const user = this.getStorage<UserProfile>(STORAGE_KEYS.USER, DEFAULT_USER);
    return {
      success: true,
      statusCode: 200,
      data: user,
      metadata: { timestamp: new Date().toISOString() }
    };
  }

  async switchProfile(profileId: string): Promise<ApiResponse<UserProfile>> {
    const target = DEMO_PROFILES.find(p => p.id === profileId) || DEFAULT_USER;
    this.setStorage(STORAGE_KEYS.USER, target);
    return {
      success: true,
      statusCode: 200,
      data: target,
      metadata: { timestamp: new Date().toISOString() }
    };
  }

  // Dashboard Aggregation
  async getDashboardSummary(currency: CurrencyCode = 'USD'): Promise<ApiResponse<DashboardSummaryData>> {
    const transactions = this.getStorage<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, DEFAULT_TRANSACTIONS);
    
    // Dynamic calculation based on currency mode
    const isINR = currency === 'INR';
    
    const summary: DashboardSummaryData = {
      kpis: {
        totalAssets: {
          value: isINR ? 124000000 : 42800000,
          formatted: isINR ? '₹12.4Cr' : '$42.8M',
          changePct: 2.4,
          periodLabel: '+2.4% YTD',
          status: 'GROWTH'
        },
        cashPosition: {
          value: isINR ? 52000000 : 5200000,
          formatted: isINR ? '₹5.2Cr' : '$5.2M',
          status: 'OPTIMAL',
          subtitle: 'Highly Liquid'
        },
        monthlyRevenue: {
          value: isINR ? 100000 : 1200000,
          formatted: isINR ? '₹1.0L' : '$1.2M',
          changePct: 4.5,
          periodLabel: '+4.5% vs Q2',
          status: 'GROWTH'
        },
        netProfit: {
          value: isINR ? 52000 : 850000,
          formatted: isINR ? '+₹52K' : '+$850k',
          marginPct: 18.4,
          periodLabel: '+0.8% Target',
          status: 'GROWTH'
        },
        netWorth: {
          value: isINR ? 1240000 : 12400000,
          formatted: isINR ? '₹12.4L' : '$12.4M',
          changePct: 2.4,
          periodLabel: '+2.4% (30d)',
          status: 'GROWTH'
        },
        monthlyBurn: {
          value: isINR ? 48000 : 85000,
          formatted: isINR ? '₹48K' : '$85K',
          status: 'ELEVATED',
          subtitle: 'Elevated spending'
        },
        savingsRate: {
          value: 52,
          formatted: '52%',
          status: 'HEALTHY'
        },
        outstandingDebt: {
          value: isINR ? 500000 : 5000000,
          formatted: isINR ? '₹5.0L' : '$5.0M',
          status: 'CONTROLLED'
        }
      },
      assetAllocation: {
        totalValuation: isINR ? 820000 : 8200000,
        formattedTotal: isINR ? '₹8.2L' : '$8.2M',
        categories: [
          { id: 'cat_equities', name: 'Equities', percentage: 65, amount: isINR ? 533000 : 5330000, color: '#d4af37' },
          { id: 'cat_real_estate', name: 'Real Estate', percentage: 25, amount: isINR ? 205000 : 2050000, color: '#2e7d32' },
          { id: 'cat_cash', name: 'Cash', percentage: 10, amount: isINR ? 82000 : 820000, color: '#a9c7ff' }
        ]
      },
      topSpendingCategories: [
        { id: 'sp_housing', category: 'Housing', amount: isINR ? 22000 : 22000, percentage: 45, color: '#d4af37' },
        { id: 'sp_transport', category: 'Transport', amount: isINR ? 12000 : 12000, percentage: 25, color: '#a9c7ff' },
        { id: 'sp_dining', category: 'Dining', amount: isINR ? 8000 : 8000, percentage: 15, color: '#86e1a5' }
      ],
      highlightedAiInsight: {
        id: 'ins_tax_opt_01',
        type: 'OPPORTUNITY',
        title: isINR ? 'AI CFO INSIGHT' : 'Tax Optimization Opportunity Detected',
        content: isINR
          ? 'Your spending increased 18% this month, primarily driven by unstructured dining expenses. Allocating ₹15K back to high-yield savings could restore your target trajectory.'
          : 'Based on your recent capital gains realization, shifting $150k to your donor-advised fund before Q4 close could reduce your estimated tax liability by 8%.',
        actionLabel: isINR ? 'View Analysis' : 'Review Strategy',
        priority: 'HIGH'
      }
    };

    return {
      success: true,
      statusCode: 200,
      data: summary,
      metadata: { timestamp: new Date().toISOString(), currency }
    };
  }

  // Cash Flow History
  async getCashFlowSeries(timeframe: '1M' | '3M' | '6M' | '1Y' = '6M'): Promise<ApiResponse<CashFlowPoint[]>> {
    const series: CashFlowPoint[] = [
      { month: 'May', income: 180000, expense: 95000, net: 85000 },
      { month: 'Jun', income: 210000, expense: 140000, net: 70000 },
      { month: 'Jul', income: 240000, expense: 88000, net: 152000 },
      { month: 'Aug', income: 195000, expense: 92000, net: 103000 },
      { month: 'Sep', income: 220000, expense: 130000, net: 90000 },
      { month: 'Oct', income: 285000, expense: 85000, net: 200000 }
    ];

    const sliceCount = timeframe === '1M' ? 2 : timeframe === '3M' ? 3 : timeframe === '6M' ? 6 : 6;
    return {
      success: true,
      statusCode: 200,
      data: series.slice(-sliceCount),
      metadata: { timestamp: new Date().toISOString() }
    };
  }

  // Net Worth Trend
  async getNetWorthTrend(timeframe: '1Y' | 'ALL' = '1Y'): Promise<ApiResponse<NetWorthPoint[]>> {
    const points: NetWorthPoint[] = [
      { date: '2025-10', netWorth: 10800000 },
      { date: '2025-12', netWorth: 11100000 },
      { date: '2026-02', netWorth: 11450000 },
      { date: '2026-04', netWorth: 11800000 },
      { date: '2026-06', netWorth: 12100000 },
      { date: '2026-08', netWorth: 12400000 }
    ];

    return {
      success: true,
      statusCode: 200,
      data: points,
      metadata: { timestamp: new Date().toISOString() }
    };
  }

  // Transactions
  async getTransactions(search?: string, category?: string): Promise<ApiResponse<Transaction[]>> {
    let txs = this.getStorage<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, DEFAULT_TRANSACTIONS);
    
    if (search && search.trim() !== '') {
      const q = search.toLowerCase();
      txs = txs.filter(t => t.title.toLowerCase().includes(q) || t.account.toLowerCase().includes(q));
    }
    if (category && category !== 'ALL') {
      txs = txs.filter(t => t.category.toUpperCase() === category.toUpperCase());
    }

    return {
      success: true,
      statusCode: 200,
      data: txs,
      pagination: {
        page: 1,
        limit: 20,
        totalRecords: txs.length,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false
      }
    };
  }

  async createTransaction(tx: Omit<Transaction, 'id' | 'timestamp'>): Promise<ApiResponse<Transaction>> {
    const txs = this.getStorage<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, DEFAULT_TRANSACTIONS);
    const newTx: Transaction = {
      ...tx,
      id: `tx_${Date.now()}`,
      timestamp: 'Just now',
      rawDate: new Date().toISOString()
    };
    const updated = [newTx, ...txs];
    this.setStorage(STORAGE_KEYS.TRANSACTIONS, updated);

    // Also record in financial memory
    const memory = this.getStorage<FinancialMemoryItem[]>(STORAGE_KEYS.MEMORY, DEFAULT_MEMORY);
    const newMem: FinancialMemoryItem = {
      id: `mem_${Date.now()}`,
      timestamp: 'Just now',
      title: `Transaction Logged: ${newTx.title}`,
      description: `Amount of ${formatCurrency(newTx.amount, newTx.currency)} categorized under ${newTx.category}.`,
      type: 'EXECUTION',
      icon: 'receipt_long'
    };
    this.setStorage(STORAGE_KEYS.MEMORY, [newMem, ...memory]);

    return {
      success: true,
      statusCode: 201,
      data: newTx,
      metadata: { timestamp: new Date().toISOString() }
    };
  }

  // AI Strategic Insights
  async getStrategicInsights(): Promise<ApiResponse<StrategicInsight[]>> {
    const insights = this.getStorage<StrategicInsight[]>(STORAGE_KEYS.INSIGHTS, DEFAULT_INSIGHTS);
    return {
      success: true,
      statusCode: 200,
      data: insights
    };
  }

  async executeStrategy(insightId: string): Promise<ApiResponse<{ executionId: string; message: string }>> {
    const insights = this.getStorage<StrategicInsight[]>(STORAGE_KEYS.INSIGHTS, DEFAULT_INSIGHTS);
    const insight = insights.find(i => i.id === insightId);

    // Add to financial memory
    const memory = this.getStorage<FinancialMemoryItem[]>(STORAGE_KEYS.MEMORY, DEFAULT_MEMORY);
    const newMem: FinancialMemoryItem = {
      id: `mem_exec_${Date.now()}`,
      timestamp: 'Just now',
      title: insight ? `Executed: ${insight.title}` : 'Strategic Execution Completed',
      description: insight ? `Automated rebalance completed with projected gain ${insight.potentialGain || 'optimal yield'}.` : 'Strategy execution logged.',
      type: 'EXECUTION',
      icon: 'check_circle'
    };
    this.setStorage(STORAGE_KEYS.MEMORY, [newMem, ...memory]);

    return {
      success: true,
      statusCode: 200,
      data: {
        executionId: `exec_${Date.now()}`,
        message: 'Strategy executed successfully. Audit event recorded.'
      }
    };
  }

  // Scenarios
  async getMarketScenarios(): Promise<ApiResponse<MarketScenario[]>> {
    const scenarios: MarketScenario[] = [
      {
        id: 'scen_01',
        title: 'Inflationary Spike',
        probability: 15,
        estimatedImpact: -4.2,
        impactType: 'NEGATIVE',
        keyDriver: 'Commodity inflation & sticky wage index'
      },
      {
        id: 'scen_02',
        title: 'Soft Landing Base Case',
        probability: 65,
        estimatedImpact: 8.5,
        impactType: 'POSITIVE',
        keyDriver: 'Controlled rate reduction & resilient enterprise profits'
      },
      {
        id: 'scen_03',
        title: 'Accelerated Rate Cuts',
        probability: 20,
        estimatedImpact: 12.1,
        impactType: 'POSITIVE',
        keyDriver: 'Central bank easing cycle & private credit expansion'
      }
    ];

    return {
      success: true,
      statusCode: 200,
      data: scenarios
    };
  }

  // Financial Memory Timeline
  async getFinancialMemory(): Promise<ApiResponse<FinancialMemoryItem[]>> {
    const memory = this.getStorage<FinancialMemoryItem[]>(STORAGE_KEYS.MEMORY, DEFAULT_MEMORY);
    return {
      success: true,
      statusCode: 200,
      data: memory
    };
  }

  // Wealth Forecast Model
  async getWealthForecast(): Promise<ApiResponse<WealthForecastData>> {
    const forecast: WealthForecastData = {
      horizon: '24_MONTHS',
      projectedTotalGainPct: 14.2,
      baselineEndingAUM: 48877600,
      confidenceInterval95: {
        p10_bearish: 44500000,
        p50_expected: 48877600,
        p90_bullish: 53200000
      },
      quarters: [
        { quarter: 'Q1 2027', projectedAUM: 44100000, changePct: 3.0, netGain: 1300000 },
        { quarter: 'Q2 2027', projectedAUM: 45600000, changePct: 6.5, netGain: 2800000 },
        { quarter: 'Q3 2027', projectedAUM: 47200000, changePct: 10.3, netGain: 4400000 },
        { quarter: 'Q4 2027', projectedAUM: 48877600, changePct: 14.2, netGain: 6077600 }
      ]
    };

    return {
      success: true,
      statusCode: 200,
      data: forecast
    };
  }

  // Wealth Holdings Breakdown
  async getWealthHoldings(): Promise<ApiResponse<AssetClassHolding[]>> {
    const holdings: AssetClassHolding[] = [
      {
        id: 'ac_equities',
        name: 'Public & Tech Equities',
        valuation: 27820000,
        allocationPct: 65,
        yieldRatePct: 4.8,
        riskRating: 'MODERATE',
        holdings: [
          { ticker: 'AAPL', name: 'Apple Inc.', shares: 45000, price: 228.50, value: 10282500, gainPct: 18.2 },
          { ticker: 'NVDA', name: 'NVIDIA Corp.', shares: 38000, price: 142.20, value: 5403600, gainPct: 44.6 },
          { ticker: 'MSFT', name: 'Microsoft Corp.', shares: 22000, price: 445.10, value: 9792200, gainPct: 12.8 },
          { ticker: 'AMZN', name: 'Amazon.com Inc.', shares: 12000, price: 195.10, value: 2341200, gainPct: 8.4 }
        ]
      },
      {
        id: 'ac_real_estate',
        name: 'Prime Real Estate Holdings',
        valuation: 10700000,
        allocationPct: 25,
        yieldRatePct: 6.2,
        riskRating: 'LOW_CONSERVATIVE',
        holdings: [
          { ticker: 'PROP-ALPINE', name: 'Alpine Luxury Chalet, St. Moritz', value: 6200000, gainPct: 9.4 },
          { ticker: 'PROP-MAYFAIR', name: 'Mayfair Commercial Residency, London', value: 4500000, gainPct: 7.1 }
        ]
      },
      {
        id: 'ac_cash',
        name: 'Treasuries & Sovereign Liquidity',
        valuation: 4280000,
        allocationPct: 10,
        yieldRatePct: 5.1,
        riskRating: 'RISK_FREE',
        holdings: [
          { ticker: 'US-T-4W', name: 'US Treasury 4-Week Bills', value: 3000000, gainPct: 5.2 },
          { ticker: 'SWISS-CHF', name: 'Swiss Franc Cash Liquidity Reserve', value: 1280000, gainPct: 1.8 }
        ]
      }
    ];

    return {
      success: true,
      statusCode: 200,
      data: holdings
    };
  }

  // Goals & Commitments
  async getGoals(): Promise<ApiResponse<WealthGoal[]>> {
    const goals = this.getStorage<WealthGoal[]>(STORAGE_KEYS.GOALS, DEFAULT_GOALS);
    return {
      success: true,
      statusCode: 200,
      data: goals
    };
  }

  async getUpcomingCommitments(): Promise<ApiResponse<UpcomingCommitment[]>> {
    return {
      success: true,
      statusCode: 200,
      data: DEFAULT_COMMITMENTS
    };
  }

  // AI Chat Assistant
  async sendChatMessage(message: string, currency: CurrencyCode = 'USD'): Promise<ApiResponse<ChatMessage>> {
    const lower = message.toLowerCase();

    // Contextual responses matching screenshots and financial queries
    if (lower.includes('private travel') || lower.includes('travel') || lower.includes('24%')) {
      return {
        success: true,
        statusCode: 200,
        data: {
          id: `msg_${Date.now()}`,
          role: 'ASSISTANT',
          headline: 'KRATOS ANALYSIS',
          text: 'The 24% increase in private travel (+$42,500) is primarily attributed to higher fuel surcharges on the NetJets fractional ownership and an unbudgeted repositioning flight from Teterboro to Aspen on Oct 14th.',
          timestamp: 'Just now',
          breakdownData: [
            { label: 'FUEL SURCHARGES', value: '+$18,200', amount: 18200, type: 'INCREASE' },
            { label: 'REPOSITIONING', value: '+$24,300', amount: 24300, type: 'INCREASE' }
          ],
          recommendation: {
            type: 'BUDGET_FORECAST',
            summary: 'Assuming fuel rates stabilize and no unbudgeted legs, Q1 private travel is forecasted at $175,000. Would you like me to adjust the master budget?',
            confirmButtonText: 'YES, ADJUST',
            cancelButtonText: 'VIEW DETAILS'
          },
          suggestedFollowUps: [
            'Can we forecast next quarter assuming baseline rates?',
            'Compare fractional jet costs vs block charter',
            'Review potential tax deductions on corporate travel'
          ]
        }
      };
    }

    if (lower.includes('spending increase') || lower.includes('why did my expenses') || lower.includes('expenses increase')) {
      return {
        success: true,
        statusCode: 200,
        data: {
          id: `msg_${Date.now()}`,
          role: 'ASSISTANT',
          headline: 'KRATOS ANALYSIS',
          text: 'Your spending increased by 18% compared to last month. Here is the breakdown of the primary drivers:',
          timestamp: 'Just now',
          breakdownData: [
            { label: 'Food & Dining', value: currency === 'INR' ? '+₹2,400' : '+$4,200', amount: 2400, type: 'INCREASE' },
            { label: 'Shopping & Retail', value: currency === 'INR' ? '+₹3,100' : '+$5,800', amount: 3100, type: 'INCREASE' },
            { label: 'Transport & Fuel', value: currency === 'INR' ? '-₹450' : '-$850', amount: 450, type: 'DECREASE' }
          ],
          recommendation: {
            type: 'SAVINGS_RESTORATION',
            summary: `To maintain your target savings rate, consider reducing discretionary spending by ${currency === 'INR' ? '₹4,000' : '$6,500'} next month.`,
            confirmButtonText: 'APPLY SPENDING CAP',
            cancelButtonText: 'VIEW CATEGORIES'
          },
          suggestedFollowUps: [
            'Can I spend ₹20,000 this weekend?',
            'Create a custom dining budget',
            'Forecast savings rate for next quarter'
          ]
        }
      };
    }

    if (lower.includes('spend') || lower.includes('can i spend')) {
      return {
        success: true,
        statusCode: 200,
        data: {
          id: `msg_${Date.now()}`,
          role: 'ASSISTANT',
          headline: 'LIQUIDITY AFFORDABILITY CHECK',
          text: `Yes, you can safely allocate this amount. Your unallocated cash reserves currently stand at ${currency === 'INR' ? '₹5.2Cr' : '$5.2M'} with a projected monthly cash flow surplus of ${currency === 'INR' ? '₹52K' : '$200K'}.`,
          timestamp: 'Just now',
          breakdownData: [
            { label: 'DISCRETIONARY BUFFER', value: currency === 'INR' ? '₹85,000' : '$145,000', amount: 85000, type: 'NEUTRAL' },
            { label: 'POST-PURCHASE LIQUIDITY', value: 'OPTIMAL', amount: 0, type: 'NEUTRAL' }
          ],
          recommendation: {
            type: 'SAFE_TRANSACTION',
            summary: 'The purchase will not trigger any portfolio rebalancing or breach your minimum liquidity cushion.',
            confirmButtonText: 'LOG COMMITMENT',
            cancelButtonText: 'CANCEL'
          },
          suggestedFollowUps: [
            'How will this impact my Q4 net worth?',
            'Show my remaining monthly budget'
          ]
        }
      };
    }

    if (lower.includes('forecast') || lower.includes('predict')) {
      return {
        success: true,
        statusCode: 200,
        data: {
          id: `msg_${Date.now()}`,
          role: 'ASSISTANT',
          headline: '24-MONTH WEALTH PROJECTION',
          text: 'Based on Monte Carlo stochastic simulation over your current 65/25/10 asset allocation, your 24-month expected wealth growth is +14.2% (+$6.08M).',
          timestamp: 'Just now',
          breakdownData: [
            { label: 'BASE CASE (P50)', value: currency === 'INR' ? '+14.2%' : '+$6.08M', amount: 6080000, type: 'INCREASE' },
            { label: 'BULL SCENARIO (P90)', value: currency === 'INR' ? '+22.4%' : '+$10.4M', amount: 10400000, type: 'INCREASE' }
          ],
          recommendation: {
            type: 'MODEL_VIEW',
            summary: 'Shifting 2.4% from short-term bonds to semiconductors could yield an additional +$1.2M alpha.',
            confirmButtonText: 'VIEW DETAILED MODEL',
            cancelButtonText: 'DISMISS'
          },
          suggestedFollowUps: [
            'Simulate an inflationary spike scenario',
            'View detailed quarterly breakdown'
          ]
        }
      };
    }

    // Default intelligent CFO assistant response
    return {
      success: true,
      statusCode: 200,
      data: {
        id: `msg_${Date.now()}`,
        role: 'ASSISTANT',
        headline: 'KRATOS INTELLIGENCE',
        text: `I have analyzed your total assets (${currency === 'INR' ? '₹12.4Cr' : '$42.8M'}) and current monthly cash flow. Your reserves are optimal with a 52% savings rate. How would you like me to assist with your portfolio or budget?`,
        timestamp: 'Just now',
        breakdownData: [
          { label: 'LIQUIDITY RATIO', value: 'HIGHLY LIQUID', amount: 5200000, type: 'NEUTRAL' },
          { label: 'ANNUAL YIELD', value: '+5.4% BLENDED', amount: 0, type: 'INCREASE' }
        ],
        recommendation: {
          type: 'OPTIMIZATION_READY',
          summary: 'A minor reallocation of 2.4% from short-term bonds to high-yield assets could increase annual yield by $1.2M.',
          confirmButtonText: 'REVIEW STRATEGY',
          cancelButtonText: 'LATER'
        },
        suggestedFollowUps: [
          'Can I spend ₹20,000?',
          'Why did my expenses increase?',
          'Analyze investments',
          'Forecast savings'
        ]
      }
    };
  }
}

export const api = new ApiClient();
