from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.transaction import (
    TransactionCreateData,
    TransactionCreateRequest,
    TransactionItem,
)
from app.services.transaction_service import TransactionService
from app.utils.pagination import build_pagination_metadata

router = APIRouter(prefix="/transactions", tags=["Money & Transactions"])


@router.get("", response_model=ApiResponse[List[TransactionItem]], status_code=status.HTTP_200_OK)
async def list_transactions(
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(20, ge=1, le=100, description="Items per page"),
    category: Optional[str] = Query("ALL", description="Category filter"),
    search: Optional[str] = Query(None, description="Query search string"),
    status_filter: Optional[str] = Query("ALL", alias="status", description="Status filter"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[TransactionItem]]:
    """Retrieves a paginated, filterable list of financial transactions."""
    service = TransactionService(db)
    items, total = await service.get_transactions(
        user_id=current_user.id,
        category=category,
        search=search,
        status=status_filter,
        page=page,
        limit=limit,
    )
    pagination = build_pagination_metadata(total_records=total, page=page, limit=limit)
    return ApiResponse(data=items, pagination=pagination)


@router.post("", response_model=ApiResponse[TransactionCreateData], status_code=status.HTTP_201_CREATED)
async def create_transaction(
    req: TransactionCreateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[TransactionCreateData]:
    """Creates a new financial transaction entry (Expense or Income)."""
    service = TransactionService(db)
    data = await service.create_transaction(user_id=current_user.id, req=req)
    return ApiResponse(statusCode=201, data=data)


@router.delete("/{transaction_id}", response_model=ApiResponse[dict], status_code=status.HTTP_200_OK)
async def delete_transaction(
    transaction_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[dict]:
    """Deletes a financial transaction ledger entry."""
    service = TransactionService(db)
    success = await service.delete_transaction(user_id=current_user.id, tx_id=transaction_id)
    if not success:
        raise HTTPException(status_code=400, detail="Unable to delete transaction")
    return ApiResponse(data={"deleted": True, "id": transaction_id})
