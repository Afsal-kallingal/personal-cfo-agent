/**
 * KRATOS Personal CFO — Core Domain & API TypeScript Contracts
 * Generated strictly from Markdown specifications in /docs/api/
 */

export type UserRole = 'EXECUTIVE_CFO' | 'FAMILY_OFFICE_ADMIN' | 'AUDITOR_READONLY';
export type TransactionType = 'INFLOW' | 'OUTFLOW' | 'NEUTRAL';
export type TransactionStatus = 'COMPLETED' | 'PENDING' | 'SCHEDULED' | 'FAILED';
export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'GBP';
export type InsightType = 'OPPORTUNITY' | 'RISK_FLAG' | 'TAX_OPTIMIZATION';
export type InsightStatus = 'DETECTED' | 'REVIEWED' | 'EXECUTED' | 'DISMISSED';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  title: string;
  avatarUrl: string;
  preferredCurrency: CurrencyCode;
  lastLogin: string;
  securityTier: string;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  data: T;
  pagination?: {
    page: number;
    limit: number;
    totalRecords: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  metadata?: {
    timestamp: string;
    requestId?: string;
    currency?: CurrencyCode;
    version?: string;
  };
}

export interface FinancialMetric {
  value: number;
  formatted: string;
  changePct?: number;
  periodLabel?: string;
  status: 'GROWTH' | 'OPTIMAL' | 'ELEVATED' | 'CONTROLLED' | 'HEALTHY' | 'ALERT';
  subtitle?: string;
  marginPct?: number;
}

export interface DashboardKPIs {
  totalAssets: FinancialMetric;
  cashPosition: FinancialMetric;
  monthlyRevenue: FinancialMetric;
  netProfit: FinancialMetric;
  netWorth: FinancialMetric;
  monthlyBurn: FinancialMetric;
  savingsRate: FinancialMetric;
  outstandingDebt: FinancialMetric;
}

export interface AllocationCategory {
  id: string;
  name: string;
  percentage: number;
  amount: number;
  color: string;
}

export interface SpendingCategory {
  id: string;
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface HighlightedInsight {
  id: string;
  type: InsightType;
  title: string;
  content: string;
  actionLabel: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface DashboardSummaryData {
  kpis: DashboardKPIs;
  assetAllocation: {
    totalValuation: number;
    formattedTotal: string;
    categories: AllocationCategory[];
  };
  topSpendingCategories: SpendingCategory[];
  highlightedAiInsight: HighlightedInsight;
}

export interface CashFlowPoint {
  month: string;
  income: number;
  expense: number;
  net: number;
}

export interface NetWorthPoint {
  date: string;
  netWorth: number;
}

export interface Transaction {
  id: string;
  title: string;
  category: string;
  account: string;
  timestamp: string;
  rawDate: string;
  amount: number;
  currency: CurrencyCode;
  type: TransactionType;
  status: TransactionStatus;
  icon: string;
}

export interface StrategicInsight {
  id: string;
  type: InsightType;
  category: string;
  title: string;
  description: string;
  potentialGain?: string;
  potentialImpact?: string;
  confidenceScore: number;
  actionText: string;
  actionType: string;
  actionDetails?: {
    shiftPercentage?: number;
    fromAsset?: string;
    toAsset?: string;
    projectedAnnualYield?: string;
    riskVariance?: string;
  };
}

export interface MarketScenario {
  id: string;
  title: string;
  probability: number;
  estimatedImpact: number;
  impactType: 'POSITIVE' | 'NEGATIVE';
  keyDriver: string;
}

export interface FinancialMemoryItem {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: 'PROPOSAL' | 'EXECUTION' | 'TAX_HARVEST' | 'BUDGET_ADJUSTMENT';
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: 'USER' | 'ASSISTANT';
  text: string;
  headline?: string;
  timestamp: string;
  breakdownData?: Array<{
    label: string;
    value: string;
    amount: number;
    type: 'INCREASE' | 'DECREASE' | 'NEUTRAL';
  }>;
  recommendation?: {
    type: string;
    summary: string;
    actionPayload?: Record<string, unknown>;
    confirmButtonText?: string;
    cancelButtonText?: string;
  };
  suggestedFollowUps?: string[];
}

export interface WealthHolding {
  ticker: string;
  name: string;
  shares?: number;
  price?: number;
  value: number;
  gainPct: number;
}

export interface AssetClassHolding {
  id: string;
  name: string;
  valuation: number;
  allocationPct: number;
  yieldRatePct: number;
  riskRating: string;
  holdings: WealthHolding[];
}

export interface WealthForecastQuarter {
  quarter: string;
  projectedAUM: number;
  changePct: number;
  netGain: number;
}

export interface WealthForecastData {
  horizon: string;
  projectedTotalGainPct: number;
  baselineEndingAUM: number;
  confidenceInterval95: {
    p10_bearish: number;
    p50_expected: number;
    p90_bullish: number;
  };
  quarters: WealthForecastQuarter[];
}

export interface WealthGoal {
  id: string;
  name: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  progressPct: number;
  deadline?: string;
  status: string;
  subtitle?: string;
  color: string;
}

export interface UpcomingCommitment {
  id: string;
  title: string;
  entity: string;
  amount: number;
  currency: CurrencyCode;
  dueDate: string;
  dueLabel: string;
  isUrgent: boolean;
  status: string;
  accountOrigin: string;
}
