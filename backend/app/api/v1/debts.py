from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.debt import Debt
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.debt import DebtResponse

router = APIRouter(prefix="/debts", tags=["Debts & Credit Facilities"])


@router.get("", response_model=ApiResponse[List[DebtResponse]], status_code=status.HTTP_200_OK)
async def list_debts(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[DebtResponse]]:
    """Retrieves all debts and credit facilities for the current user."""
    result = await db.execute(
        select(Debt).where(Debt.user_id == current_user.id)
    )
    debts = result.scalars().all()
    return ApiResponse(
        data=[
            DebtResponse(
                id=str(d.id),
                user_id=str(d.user_id),
                title=d.title,
                lender=d.lender,
                debt_type=d.debt_type,
                principal_amount=d.principal_amount,
                remaining_balance=d.remaining_balance,
                interest_rate_pct=d.interest_rate_pct,
                monthly_payment=d.monthly_payment,
                currency=d.currency,
                maturity_date=d.maturity_date,
                status=d.status,
                created_at=d.created_at,
            )
            for d in debts
        ]
    )
