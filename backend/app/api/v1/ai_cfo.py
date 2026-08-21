from typing import List
from fastapi import APIRouter, Depends, Path, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.ai_cfo import (
    ChatRequest,
    ChatResponseData,
    FinancialMemoryItemSchema,
    MarketScenarioSchema,
)
from app.schemas.common import ApiResponse
from app.schemas.insight import InsightExecutionData, StrategicInsightSchema
from app.services.ai_cfo_service import AICFOService

router = APIRouter(prefix="/ai", tags=["AI CFO & Strategic Intelligence"])


@router.post("/chat", response_model=ApiResponse[ChatResponseData], status_code=status.HTTP_200_OK)
async def chat_with_cfo(
    req: ChatRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[ChatResponseData]:
    """Conversational endpoint for executive AI CFO with breakdown analytics and recommendations."""
    service = AICFOService(db)
    data = await service.chat(current_user.id, req)
    return ApiResponse(data=data)


@router.get("/insights", response_model=ApiResponse[List[StrategicInsightSchema]], status_code=status.HTTP_200_OK)
async def get_strategic_insights(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[StrategicInsightSchema]]:
    """Retrieves prioritized strategic opportunity and risk cards detected by market engines."""
    service = AICFOService(db)
    data = await service.get_insights(current_user.id)
    return ApiResponse(data=data)


@router.post(
    "/insights/{insight_id}/execute",
    response_model=ApiResponse[InsightExecutionData],
    status_code=status.HTTP_200_OK,
)
async def execute_insight_strategy(
    insight_id: str = Path(..., description="Unique ID of the insight card to execute"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[InsightExecutionData]:
    """Executes an algorithmic strategy or portfolio rebalancing approved by the Executive."""
    service = AICFOService(db)
    data = await service.execute_insight(current_user.id, insight_id)
    return ApiResponse(data=data)


@router.get("/scenarios", response_model=ApiResponse[List[MarketScenarioSchema]], status_code=status.HTTP_200_OK)
async def get_macro_scenarios(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[MarketScenarioSchema]]:
    """Simulates macro market scenario outcomes and returns probabilistic returns."""
    service = AICFOService(db)
    data = await service.get_scenarios(current_user.id)
    return ApiResponse(data=data)


@router.get("/memory", response_model=ApiResponse[List[FinancialMemoryItemSchema]], status_code=status.HTTP_200_OK)
async def get_financial_memory_timeline(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[FinancialMemoryItemSchema]]:
    """Retrieves chronological timeline of autonomous financial operations, proposals, and tax harvests."""
    service = AICFOService(db)
    data = await service.get_financial_memory(current_user.id)
    return ApiResponse(data=data)
