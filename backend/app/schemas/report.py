from datetime import datetime
from typing import Any, Dict, Optional
from pydantic import BaseModel, ConfigDict


class ReportCreate(BaseModel):
    title: str
    report_type: str
    period: str
    summary_text: Optional[str] = None
    report_data: Dict[str, Any]


class ReportResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    title: str
    report_type: str
    period: str
    summary_text: Optional[str] = None
    report_data: Dict[str, Any]
    file_url: Optional[str] = None
    created_at: datetime
