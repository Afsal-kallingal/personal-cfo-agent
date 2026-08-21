from typing import List
from fastapi import APIRouter, Depends, Path, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.insight import InsightExecutionData, StrategicInsightSchema
from app.services.ai_cfo_service import AICFOService

router = APIRouter(prefix="/insights", tags=["Strategic Insights"])


@router.get("", response_model=ApiResponse[List[StrategicInsightSchema]], status_code=status.HTTP_200_OK)
async def list_insights(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[StrategicInsightSchema]]:
    """Retrieves all active strategic opportunities and risk flag cards."""
    service = AICFOService(db)
    data = await service.get_insights(current_user.id)
    return ApiResponse(data=data)


@router.post("/{insight_id}/execute", response_model=ApiResponse[InsightExecutionData], status_code=status.HTTP_200_OK)
async def execute_insight(
    insight_id: str = Path(..., description="Insight ID to execute"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[InsightExecutionData]:
    """Executes the strategic action for an insight."""
    service = AICFOService(db)
    data = await service.execute_insight(current_user.id, insight_id)
    return ApiResponse(data=data)
