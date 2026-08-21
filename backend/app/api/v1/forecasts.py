from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.forecast import WealthForecastResponseData
from app.services.forecast_service import ForecastService

router = APIRouter(prefix="/forecasts", tags=["Forecasts & Projections"])


@router.get("/projection", response_model=ApiResponse[WealthForecastResponseData], status_code=status.HTTP_200_OK)
async def get_forecast_projection(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[WealthForecastResponseData]:
    """Retrieves predictive wealth forecast projections."""
    service = ForecastService(db)
    data = await service.get_wealth_forecast(current_user.id)
    return ApiResponse(data=data)
