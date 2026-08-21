from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.sip import SIP
from app.models.user import User
from app.schemas.common import ApiResponse

router = APIRouter(prefix="/sips", tags=["Systematic Investment Plans"])


@router.get("", response_model=ApiResponse[List[dict]], status_code=status.HTTP_200_OK)
async def list_sips(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[dict]]:
    """Retrieves all SIP schedules for the current user."""
    result = await db.execute(select(SIP).where(SIP.user_id == current_user.id))
    sips = result.scalars().all()
    return ApiResponse(
        data=[
            {
                "id": str(s.id),
                "planName": s.plan_name,
                "targetAsset": s.target_asset,
                "amount": float(s.amount),
                "currency": s.currency,
                "frequency": s.frequency,
                "executionDayOfMonth": s.execution_day_of_month,
                "nextExecutionDate": s.next_execution_date.isoformat(),
                "isActive": s.is_active,
            }
            for s in sips
        ]
    )
