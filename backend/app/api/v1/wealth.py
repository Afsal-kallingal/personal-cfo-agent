from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.asset import HoldingsResponseData
from app.schemas.common import ApiResponse
from app.schemas.forecast import WealthForecastResponseData
from app.services.forecast_service import ForecastService
from app.services.investment_service import InvestmentService

router = APIRouter(prefix="/wealth", tags=["Wealth & Portfolio Management"])


@router.get("/holdings", response_model=ApiResponse[HoldingsResponseData], status_code=status.HTTP_200_OK)
async def get_wealth_holdings(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[HoldingsResponseData]:
    """Retrieves institutional asset breakdown, valuation weights, unrealized P&L, and liquidity."""
    service = InvestmentService(db)
    data = await service.get_wealth_holdings(current_user.id)
    return ApiResponse(data=data)


@router.get("/forecast", response_model=ApiResponse[WealthForecastResponseData], status_code=status.HTTP_200_OK)
async def get_wealth_forecast(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[WealthForecastResponseData]:
    """Fetches the 24-Month Predictive Wealth Projection calculated using Monte Carlo models."""
    service = ForecastService(db)
    data = await service.get_wealth_forecast(current_user.id)
    return ApiResponse(data=data)
