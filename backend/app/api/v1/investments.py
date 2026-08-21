from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.asset import HoldingsResponseData
from app.schemas.common import ApiResponse
from app.services.investment_service import InvestmentService

router = APIRouter(prefix="/investments", tags=["Investments & Securities"])


@router.get("", response_model=ApiResponse[HoldingsResponseData], status_code=status.HTTP_200_OK)
async def list_investments(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[HoldingsResponseData]:
    """Retrieves portfolio investments and positions."""
    service = InvestmentService(db)
    data = await service.get_wealth_holdings(current_user.id)
    return ApiResponse(data=data)
