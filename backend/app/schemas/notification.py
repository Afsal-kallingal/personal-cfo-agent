from datetime import datetime
from typing import Any, Dict, Optional
from pydantic import BaseModel, ConfigDict


class NotificationBase(BaseModel):
    title: str
    message: str
    type: str = "INFO"
    priority: str = "MEDIUM"
    action_url: Optional[str] = None
    payload: Optional[Dict[str, Any]] = None


class NotificationCreate(NotificationBase):
    pass


class NotificationResponse(NotificationBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str
    is_read: bool
    created_at: datetime
