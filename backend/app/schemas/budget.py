from datetime import datetime
from decimal import Decimal
from typing import Optional
from pydantic import BaseModel, ConfigDict


class BudgetBase(BaseModel):
    category: str
    target_amount: Decimal
    currency: str = "USD"
    period: str = "MONTHLY"
    start_date: datetime
    end_date: datetime


class BudgetCreate(BudgetBase):
    pass


class BudgetUpdate(BaseModel):
    target_amount: Optional[Decimal] = None
    period: Optional[str] = None


class BudgetResponse(BudgetBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    created_at: datetime
