from datetime import date
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class RecurringPaymentCreate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    title: str = Field(..., description="Name of fixed expense (e.g. House Rent, Car Loan EMI)")
    payee: Optional[str] = Field(default="", description="Payee / Provider")
    category: str = Field(default="HOUSING", description="Expense category")
    amount: float = Field(..., gt=0, description="Monthly fixed amount in INR")
    currency: str = Field(default="INR")
    frequency: str = Field(default="MONTHLY")
    dueDayOfMonth: int = Field(default=5, ge=1, le=31, description="Day of month when bill is due")
    autoPay: bool = Field(default=False)
    accountName: Optional[str] = Field(default=None)


class RecurringPaymentUpdate(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    title: Optional[str] = None
    payee: Optional[str] = None
    category: Optional[str] = None
    amount: Optional[float] = None
    dueDayOfMonth: Optional[int] = None
    isActive: Optional[bool] = None
    autoPay: Optional[bool] = None


class RecurringPaymentResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    title: str
    payee: str
    category: str
    amount: float
    currency: str = "INR"
    frequency: str = "MONTHLY"
    dueDayOfMonth: int
    nextBillingDate: str
    isActive: bool = True
    autoPay: bool = False
