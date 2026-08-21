from typing import Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.dashboard import CashFlowData, DashboardSummaryData, NetWorthTrendData
from app.services.dashboard_service import DashboardService

router = APIRouter(prefix="/dashboard", tags=["Dashboard & Command Center"])


@router.get("/summary", response_model=ApiResponse[DashboardSummaryData], status_code=status.HTTP_200_OK)
async def get_dashboard_summary(
    currency: Optional[str] = Query("USD", description="Preferred ISO currency code"),
    period: Optional[str] = Query("MTD", description="Reporting timeframe"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[DashboardSummaryData]:
    """Returns the complete executive snapshot including core KPIs, liquidity, revenue, burn, and alerts."""
    service = DashboardService(db)
    data = await service.get_summary(current_user.id, currency=currency, period=period)
    return ApiResponse(data=data)


@router.get("/cashflow", response_model=ApiResponse[CashFlowData], status_code=status.HTTP_200_OK)
async def get_cashflow_series(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[CashFlowData]:
    """Retrieves monthly time-series for Cash Flow (Income vs Expenses)."""
    service = DashboardService(db)
    data = await service.get_cashflow(current_user.id)
    return ApiResponse(data=data)


@router.get("/net-worth-trend", response_model=ApiResponse[NetWorthTrendData], status_code=status.HTTP_200_OK)
async def get_net_worth_trend(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[NetWorthTrendData]:
    """Retrieves historical valuation curve data points for charting."""
    service = DashboardService(db)
    data = await service.get_net_worth_trend(current_user.id)
    return ApiResponse(data=data)
