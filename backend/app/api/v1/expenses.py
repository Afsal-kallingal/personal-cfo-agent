from typing import List, Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.transaction import TransactionItem
from app.services.transaction_service import TransactionService
from app.utils.pagination import build_pagination_metadata

router = APIRouter(prefix="/expenses", tags=["Expense Management"])


@router.get("", response_model=ApiResponse[List[TransactionItem]], status_code=status.HTTP_200_OK)
@router.get("/summary", response_model=ApiResponse[List[TransactionItem]], status_code=status.HTTP_200_OK)
async def list_expenses(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    category: Optional[str] = Query(None),
    search: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[TransactionItem]]:
    """Lists outflow and lifestyle expense transactions."""
    service = TransactionService(db)
    items, total = await service.get_transactions(
        user_id=current_user.id,
        category=category,
        search=search,
        page=page,
        limit=limit,
    )
    pagination = build_pagination_metadata(total_records=total, page=page, limit=limit)
    return ApiResponse(data=items, pagination=pagination)
