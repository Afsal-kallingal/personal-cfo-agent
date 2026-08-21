from typing import Optional
from pydantic import BaseModel, ConfigDict


class WealthGoalSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    name: str
    category: str
    targetAmount: float
    currentAmount: float
    progressPct: float
    deadline: Optional[str] = None
    status: str = "ON_TRACK"
    subtitle: Optional[str] = None
    color: str = "#d4af37"


class WealthGoalCreate(BaseModel):
    name: str
    category: str
    target_amount: float
    current_amount: float = 0.0
    deadline_date: Optional[str] = None
    color_hex: Optional[str] = "#d4af37"
