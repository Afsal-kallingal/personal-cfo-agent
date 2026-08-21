from typing import Any, Dict, List, Optional
from pydantic import BaseModel, ConfigDict, Field


class ChatContext(BaseModel):
    includePortfolioContext: bool = True
    selectedTimeframe: Optional[str] = "Q3_2026"


class ChatRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    message: str = Field(..., min_length=1)
    sessionId: Optional[str] = None
    context: Optional[ChatContext] = None


class BreakdownDataItem(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    label: str
    value: str
    amount: float
    type: str = "INCREASE"  # INCREASE, DECREASE, NEUTRAL


class RecommendationItem(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    type: str
    summary: str
    actionPayload: Optional[Dict[str, Any]] = None
    confirmButtonText: Optional[str] = "EXECUTE"
    cancelButtonText: Optional[str] = "VIEW DETAILS"


class ChatResponseData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    role: str = "ASSISTANT"
    headline: Optional[str] = "KRATOS ANALYSIS"
    text: str
    breakdownData: Optional[List[BreakdownDataItem]] = None
    recommendation: Optional[RecommendationItem] = None
    suggestedFollowUps: Optional[List[str]] = None


class MarketScenarioSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    title: str
    probability: float
    estimatedImpact: float
    impactType: str  # POSITIVE, NEGATIVE
    keyDriver: str


class FinancialMemoryItemSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    timestamp: str
    title: str
    description: str
    type: str  # PROPOSAL, EXECUTION, TAX_HARVEST, BUDGET_ADJUSTMENT
    icon: str = "psychology"
