from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.budget import BudgetCreate, BudgetResponse
from app.schemas.common import ApiResponse
from app.services.budget_service import BudgetService

router = APIRouter(prefix="/budgets", tags=["Budgets & Allocation"])


@router.get("", response_model=ApiResponse[List[BudgetResponse]], status_code=status.HTTP_200_OK)
async def list_budgets(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[BudgetResponse]]:
    """Retrieves all budget allocations for the current user."""
    service = BudgetService(db)
    budgets = await service.list_budgets(current_user.id)
    return ApiResponse(
        data=[
            BudgetResponse(
                id=str(b.id),
                user_id=str(b.user_id),
                category=b.category,
                target_amount=b.target_amount,
                currency=b.currency,
                period=b.period,
                start_date=b.start_date,
                end_date=b.end_date,
                created_at=b.created_at,
            )
            for b in budgets
        ]
    )


@router.post("", response_model=ApiResponse[BudgetResponse], status_code=status.HTTP_201_CREATED)
async def create_budget(
    req: BudgetCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[BudgetResponse]:
    """Creates a new budget target."""
    service = BudgetService(db)
    b = await service.create_budget(current_user.id, req)
    return ApiResponse(
        statusCode=201,
        data=BudgetResponse(
            id=str(b.id),
            user_id=str(b.user_id),
            category=b.category,
            target_amount=b.target_amount,
            currency=b.currency,
            period=b.period,
            start_date=b.start_date,
            end_date=b.end_date,
            created_at=b.created_at,
        ),
    )
