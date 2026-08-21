from datetime import date, datetime
from decimal import Decimal
from typing import Optional
from pydantic import BaseModel, ConfigDict


class DebtBase(BaseModel):
    title: str
    lender: str
    debt_type: str = "MORTGAGE"
    principal_amount: Decimal
    remaining_balance: Decimal
    interest_rate_pct: Decimal
    monthly_payment: Decimal
    currency: str = "USD"
    maturity_date: Optional[date] = None
    status: str = "ACTIVE"


class DebtCreate(DebtBase):
    pass


class DebtUpdate(BaseModel):
    remaining_balance: Optional[Decimal] = None
    status: Optional[str] = None


class DebtResponse(DebtBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    created_at: datetime
