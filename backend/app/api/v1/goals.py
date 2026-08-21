from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.commitment import UpcomingCommitmentSchema
from app.schemas.common import ApiResponse
from app.schemas.goal import WealthGoalSchema
from app.services.goal_service import GoalService

router = APIRouter(prefix="/planning", tags=["Planning, Goals & Commitments"])


@router.get("/goals", response_model=ApiResponse[List[WealthGoalSchema]], status_code=status.HTTP_200_OK)
async def get_wealth_goals(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[WealthGoalSchema]]:
    """Retrieves strategic wealth goals, funding progress, and target completion dates."""
    service = GoalService(db)
    data = await service.get_wealth_goals(current_user.id)
    return ApiResponse(data=data)


@router.get(
    "/commitments",
    response_model=ApiResponse[List[UpcomingCommitmentSchema]],
    status_code=status.HTTP_200_OK,
)
async def get_upcoming_commitments(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[UpcomingCommitmentSchema]]:
    """Retrieves scheduled capital calls, estate tax payments, and loan amortizations."""
    service = GoalService(db)
    data = await service.get_upcoming_commitments(current_user.id)
    return ApiResponse(data=data)
