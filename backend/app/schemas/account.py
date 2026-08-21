from datetime import datetime
from decimal import Decimal
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class AccountBase(BaseModel):
    institution_name: str
    account_number_mask: str
    account_type: str
    current_balance: Decimal = Field(default=Decimal("0.00"))
    currency: str = "USD"
    is_liquid: bool = True


class AccountCreate(AccountBase):
    pass


class AccountUpdate(BaseModel):
    institution_name: Optional[str] = None
    account_type: Optional[str] = None
    current_balance: Optional[Decimal] = None
    is_liquid: Optional[bool] = None


class AccountResponse(AccountBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    created_at: datetime
