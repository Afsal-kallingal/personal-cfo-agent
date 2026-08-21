from datetime import datetime
from decimal import Decimal
from typing import Optional
from pydantic import BaseModel, ConfigDict


class InvestmentBase(BaseModel):
    symbol: str
    name: str
    asset_class: str
    quantity: Decimal = Decimal("1.0000")
    invested_amount: Decimal
    current_value: Decimal
    currency: str = "USD"
    unrealized_pnl: Decimal = Decimal("0.00")
    unrealized_pnl_pct: Decimal = Decimal("0.00")


class InvestmentCreate(InvestmentBase):
    pass


class InvestmentUpdate(BaseModel):
    quantity: Optional[Decimal] = None
    current_value: Optional[Decimal] = None
    unrealized_pnl: Optional[Decimal] = None
    unrealized_pnl_pct: Optional[Decimal] = None


class InvestmentResponse(InvestmentBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    created_at: datetime
