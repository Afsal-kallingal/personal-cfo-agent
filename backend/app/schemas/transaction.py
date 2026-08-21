from datetime import datetime
from decimal import Decimal
from typing import List, Optional
from pydantic import BaseModel, ConfigDict, Field


class TransactionItem(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    title: str
    category: str
    account: str
    timestamp: str
    rawDate: str
    amount: float
    currency: str = "USD"
    type: str  # INFLOW, OUTFLOW, NEUTRAL
    status: str = "COMPLETED"
    icon: str = "payments"


class TransactionCreateRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    title: str
    category: str
    account: str
    amount: float
    currency: str = "USD"
    type: str = "OUTFLOW"  # INFLOW, OUTFLOW, NEUTRAL
    date: Optional[str] = None
    notes: Optional[str] = None
    tags: Optional[List[str]] = None


class AffectedBalances(BaseModel):
    cashPosition: float
    monthlyBurn: float


class TransactionCreateData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    title: str
    amount: float
    status: str = "COMPLETED"
    createdAt: str
    affectedBalances: AffectedBalances
