from typing import Optional
from pydantic import BaseModel, ConfigDict


class UpcomingCommitmentSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    title: str
    entity: str
    amount: float
    currency: str = "USD"
    dueDate: str
    dueLabel: str
    isUrgent: bool = False
    status: str = "SCHEDULED"
    accountOrigin: str = "Treasury Liquid Reserve"


class UpcomingCommitmentCreate(BaseModel):
    title: str
    entity_name: str
    amount: float
    currency: str = "USD"
    due_date: str
    is_urgent: bool = False
    account_origin: Optional[str] = None
