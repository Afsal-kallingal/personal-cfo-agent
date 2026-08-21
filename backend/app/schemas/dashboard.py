from typing import List, Optional
from pydantic import BaseModel, ConfigDict


class FinancialMetricSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    value: float
    formatted: str
    changePct: Optional[float] = None
    periodLabel: Optional[str] = None
    status: str
    subtitle: Optional[str] = None
    marginPct: Optional[float] = None


class DashboardKPIsSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    totalAssets: FinancialMetricSchema
    cashPosition: FinancialMetricSchema
    monthlyRevenue: FinancialMetricSchema
    netProfit: FinancialMetricSchema
    netWorth: FinancialMetricSchema
    monthlyBurn: FinancialMetricSchema
    savingsRate: FinancialMetricSchema
    outstandingDebt: FinancialMetricSchema


class AllocationCategorySchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    name: str
    percentage: float
    amount: float
    color: str


class AssetAllocationSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    totalValuation: float
    formattedTotal: str
    categories: List[AllocationCategorySchema]


class TopSpendingCategorySchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    category: str
    amount: float
    percentage: float
    color: str


class HighlightedInsightSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    type: str
    title: str
    content: str
    actionLabel: str
    priority: str = "HIGH"


class DashboardSummaryData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    kpis: DashboardKPIsSchema
    assetAllocation: AssetAllocationSchema
    topSpendingCategories: List[TopSpendingCategorySchema]
    highlightedAiInsight: Optional[HighlightedInsightSchema] = None


class CashFlowPointSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    month: str
    income: float
    expense: float
    net: float


class CashFlowData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    period: str = "6M"
    series: List[CashFlowPointSchema]


class NetWorthPointSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    date: str
    netWorth: float


class NetWorthTrendData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    timeframe: str = "1Y"
    points: List[NetWorthPointSchema]
