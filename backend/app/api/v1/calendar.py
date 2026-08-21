from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.commitment import UpcomingCommitmentSchema
from app.schemas.common import ApiResponse
from app.services.goal_service import GoalService

router = APIRouter(prefix="/calendar", tags=["Financial Calendar & Schedules"])


@router.get("/events", response_model=ApiResponse[List[UpcomingCommitmentSchema]], status_code=status.HTTP_200_OK)
async def get_calendar_events(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[UpcomingCommitmentSchema]]:
    """Retrieves all scheduled calendar events, capital call deadlines, and tax due dates."""
    service = GoalService(db)
    commitments = await service.get_upcoming_commitments(current_user.id)
    return ApiResponse(data=commitments)
