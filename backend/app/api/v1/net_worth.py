from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.dashboard import NetWorthTrendData
from app.services.dashboard_service import DashboardService

router = APIRouter(prefix="/net-worth", tags=["Net Worth Aggregation"])


@router.get("", response_model=ApiResponse[NetWorthTrendData], status_code=status.HTTP_200_OK)
@router.get("/summary", response_model=ApiResponse[NetWorthTrendData], status_code=status.HTTP_200_OK)
@router.get("/trend", response_model=ApiResponse[NetWorthTrendData], status_code=status.HTTP_200_OK)
async def get_net_worth_trend(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[NetWorthTrendData]:
    """Retrieves net worth historical valuation curve points."""
    service = DashboardService(db)
    data = await service.get_net_worth_trend(current_user.id)
    return ApiResponse(data=data)
