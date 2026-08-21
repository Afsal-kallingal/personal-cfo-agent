from app.schemas.common import (
    ApiResponse,
    ErrorDetail,
    ErrorPayload,
    ErrorResponse,
    PaginationMetadata,
    ResponseMetadata,
)
from app.schemas.auth import (
    AuthMeData,
    LoginData,
    LoginRequest,
    RequestAccessData,
    RequestAccessRequest,
    UserProfileSchema,
)
from app.schemas.user import UserCreate, UserResponse, UserUpdate
from app.schemas.account import AccountCreate, AccountResponse, AccountUpdate
from app.schemas.transaction import (
    AffectedBalances,
    TransactionCreateData,
    TransactionCreateRequest,
    TransactionItem,
)
from app.schemas.budget import BudgetCreate, BudgetResponse, BudgetUpdate
from app.schemas.investment import InvestmentCreate, InvestmentResponse, InvestmentUpdate
from app.schemas.asset import AssetClassHoldingSchema, HoldingsResponseData, WealthHoldingSchema
from app.schemas.debt import DebtCreate, DebtResponse, DebtUpdate
from app.schemas.goal import WealthGoalCreate, WealthGoalSchema
from app.schemas.commitment import UpcomingCommitmentCreate, UpcomingCommitmentSchema
from app.schemas.forecast import (
    ConfidenceInterval95,
    WealthForecastQuarterSchema,
    WealthForecastResponseData,
)
from app.schemas.report import ReportCreate, ReportResponse
from app.schemas.dashboard import (
    AllocationCategorySchema,
    AssetAllocationSchema,
    CashFlowData,
    CashFlowPointSchema,
    DashboardKPIsSchema,
    DashboardSummaryData,
    FinancialMetricSchema,
    HighlightedInsightSchema,
    NetWorthPointSchema,
    NetWorthTrendData,
    TopSpendingCategorySchema,
)
from app.schemas.insight import (
    ActionDetailsSchema,
    AuditRecordSchema,
    InsightExecutionData,
    StrategicInsightSchema,
)
from app.schemas.notification import NotificationCreate, NotificationResponse
from app.schemas.ai_cfo import (
    BreakdownDataItem,
    ChatContext,
    ChatRequest,
    ChatResponseData,
    FinancialMemoryItemSchema,
    MarketScenarioSchema,
    RecommendationItem,
)

__all__ = [
    "ApiResponse",
    "PaginationMetadata",
    "ResponseMetadata",
    "ErrorDetail",
    "ErrorPayload",
    "ErrorResponse",
    "LoginRequest",
    "LoginData",
    "UserProfileSchema",
    "AuthMeData",
    "RequestAccessRequest",
    "RequestAccessData",
    "UserCreate",
    "UserResponse",
    "UserUpdate",
    "AccountCreate",
    "AccountResponse",
    "AccountUpdate",
    "TransactionItem",
    "TransactionCreateRequest",
    "TransactionCreateData",
    "AffectedBalances",
    "BudgetCreate",
    "BudgetResponse",
    "BudgetUpdate",
    "InvestmentCreate",
    "InvestmentResponse",
    "InvestmentUpdate",
    "WealthHoldingSchema",
    "AssetClassHoldingSchema",
    "HoldingsResponseData",
    "DebtCreate",
    "DebtResponse",
    "DebtUpdate",
    "WealthGoalSchema",
    "WealthGoalCreate",
    "UpcomingCommitmentSchema",
    "UpcomingCommitmentCreate",
    "ConfidenceInterval95",
    "WealthForecastQuarterSchema",
    "WealthForecastResponseData",
    "ReportCreate",
    "ReportResponse",
    "FinancialMetricSchema",
    "DashboardKPIsSchema",
    "AllocationCategorySchema",
    "AssetAllocationSchema",
    "TopSpendingCategorySchema",
    "HighlightedInsightSchema",
    "DashboardSummaryData",
    "CashFlowPointSchema",
    "CashFlowData",
    "NetWorthPointSchema",
    "NetWorthTrendData",
    "ActionDetailsSchema",
    "StrategicInsightSchema",
    "AuditRecordSchema",
    "InsightExecutionData",
    "NotificationCreate",
    "NotificationResponse",
    "ChatContext",
    "ChatRequest",
    "BreakdownDataItem",
    "RecommendationItem",
    "ChatResponseData",
    "MarketScenarioSchema",
    "FinancialMemoryItemSchema",
]
