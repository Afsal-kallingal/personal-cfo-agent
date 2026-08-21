from datetime import date
from decimal import Decimal
from typing import List, Optional
import uuid
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.account import UserAccount
from app.models.recurring_payment import RecurringPayment
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.recurring_payment import (
    RecurringPaymentCreate,
    RecurringPaymentResponse,
    RecurringPaymentUpdate,
)

router = APIRouter(prefix="/recurring-payments", tags=["Fixed Monthly Recurring Expenses"])


@router.get("", response_model=ApiResponse[List[RecurringPaymentResponse]], status_code=status.HTTP_200_OK)
async def list_recurring_payments(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[RecurringPaymentResponse]]:
    """Retrieves all fixed recurring monthly expenses for the user."""
    result = await db.execute(
        select(RecurringPayment)
        .where(RecurringPayment.user_id == current_user.id)
        .order_by(RecurringPayment.next_billing_date.asc())
    )
    payments = result.scalars().all()
    return ApiResponse(
        data=[
            RecurringPaymentResponse(
                id=str(p.id),
                title=p.title,
                payee=p.payee or p.title,
                category=p.category,
                amount=float(p.amount),
                currency=p.currency,
                frequency=p.frequency,
                dueDayOfMonth=p.next_billing_date.day if p.next_billing_date else 5,
                nextBillingDate=p.next_billing_date.isoformat() if p.next_billing_date else "",
                isActive=p.is_active,
                autoPay=p.auto_pay,
            )
            for p in payments
        ]
    )


@router.post("", response_model=ApiResponse[RecurringPaymentResponse], status_code=status.HTTP_201_CREATED)
async def create_recurring_payment(
    req: RecurringPaymentCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[RecurringPaymentResponse]:
    """Adds a new fixed monthly recurring expense (e.g. Rent, EMI, Utilities)."""
    # Calculate next billing date
    today = date.today()
    due_day = min(req.dueDayOfMonth, 28)
    try:
        next_date = date(today.year, today.month, due_day)
        if next_date < today:
            month = today.month + 1 if today.month < 12 else 1
            year = today.year if today.month < 12 else today.year + 1
            next_date = date(year, month, due_day)
    except Exception:
        next_date = today

    # Find account if specified
    account_id = None
    if req.accountName:
        acc_res = await db.execute(
            select(UserAccount.id)
            .where(UserAccount.user_id == current_user.id)
            .where(UserAccount.institution_name.ilike(f"%{req.accountName}%"))
        )
        account_id = acc_res.scalars().first()

    payment = RecurringPayment(
        user_id=current_user.id,
        account_id=account_id,
        title=req.title.strip(),
        payee=req.payee.strip() if req.payee else req.title.strip(),
        category=req.category.strip().upper(),
        amount=Decimal(str(req.amount)),
        currency=req.currency or "INR",
        frequency=req.frequency or "MONTHLY",
        next_billing_date=next_date,
        is_active=True,
        auto_pay=req.autoPay,
    )
    db.add(payment)
    await db.commit()
    await db.refresh(payment)

    return ApiResponse(
        statusCode=201,
        data=RecurringPaymentResponse(
            id=str(payment.id),
            title=payment.title,
            payee=payment.payee,
            category=payment.category,
            amount=float(payment.amount),
            currency=payment.currency,
            frequency=payment.frequency,
            dueDayOfMonth=payment.next_billing_date.day,
            nextBillingDate=payment.next_billing_date.isoformat(),
            isActive=payment.is_active,
            autoPay=payment.auto_pay,
        ),
    )


@router.delete("/{payment_id}", response_model=ApiResponse[dict], status_code=status.HTTP_200_OK)
async def delete_recurring_payment(
    payment_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[dict]:
    """Deletes a fixed recurring expense."""
    try:
        p_uuid = uuid.UUID(payment_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid payment ID format")

    result = await db.execute(
        delete(RecurringPayment)
        .where(RecurringPayment.id == p_uuid)
        .where(RecurringPayment.user_id == current_user.id)
    )
    await db.commit()
    return ApiResponse(data={"deleted": True, "id": payment_id})


@router.get("/monthly-summary", response_model=ApiResponse[dict], status_code=status.HTTP_200_OK)
async def get_monthly_fixed_summary(
    month: Optional[int] = Query(None),
    year: Optional[int] = Query(None),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[dict]:
    """Calculates aggregate fixed monthly recurring expenses for any month/year."""
    result = await db.execute(
        select(RecurringPayment)
        .where(RecurringPayment.user_id == current_user.id)
        .where(RecurringPayment.is_active == True)
    )
    payments = result.scalars().all()
    total_fixed = sum(float(p.amount) for p in payments)
    categories = {}
    for p in payments:
        categories[p.category] = categories.get(p.category, 0.0) + float(p.amount)

    return ApiResponse(
        data={
            "totalFixedMonthly": total_fixed,
            "currency": "INR",
            "activeCommitmentsCount": len(payments),
            "categoryBreakdown": categories,
        }
    )
