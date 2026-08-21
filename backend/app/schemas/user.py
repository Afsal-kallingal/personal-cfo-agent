from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from app.models.user import UserRole


class UserBase(BaseModel):
    email: str
    full_name: str
    title: str = "Chief Financial Officer"
    role: UserRole = UserRole.EXECUTIVE_CFO
    preferred_currency: str = "USD"
    avatar_url: Optional[str] = None


class UserCreate(UserBase):
    passcode: str = Field(..., min_length=6)


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    title: Optional[str] = None
    preferred_currency: Optional[str] = None
    avatar_url: Optional[str] = None


class UserResponse(UserBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    is_active: bool
    created_at: datetime
