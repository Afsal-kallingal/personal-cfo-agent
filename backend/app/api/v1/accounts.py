from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.account import AccountCreate, AccountResponse
from app.schemas.common import ApiResponse
from app.services.account_service import AccountService

router = APIRouter(prefix="/accounts", tags=["Financial Accounts & Banks"])


@router.get("", response_model=ApiResponse[List[AccountResponse]], status_code=status.HTTP_200_OK)
@router.get("/me", response_model=ApiResponse[List[AccountResponse]], status_code=status.HTTP_200_OK)
async def list_accounts(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[AccountResponse]]:
    """Retrieves all accounts for the current user."""
    service = AccountService(db)
    accounts = await service.list_user_accounts(current_user.id)
    return ApiResponse(
        data=[
            AccountResponse(
                id=str(acc.id),
                user_id=str(acc.user_id),
                institution_name=acc.institution_name,
                account_number_mask=acc.account_number_mask,
                account_type=acc.account_type,
                current_balance=acc.current_balance,
                currency=acc.currency,
                is_liquid=acc.is_liquid,
                created_at=acc.created_at,
            )
            for acc in accounts
        ]
    )


@router.post("", response_model=ApiResponse[AccountResponse], status_code=status.HTTP_201_CREATED)
async def create_account(
    req: AccountCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[AccountResponse]:
    """Adds a new financial account."""
    service = AccountService(db)
    acc = await service.create_account(current_user.id, req)
    return ApiResponse(
        statusCode=201,
        data=AccountResponse(
            id=str(acc.id),
            user_id=str(acc.user_id),
            institution_name=acc.institution_name,
            account_number_mask=acc.account_number_mask,
            account_type=acc.account_type,
            current_balance=acc.current_balance,
            currency=acc.currency,
            is_liquid=acc.is_liquid,
            created_at=acc.created_at,
        ),
    )
