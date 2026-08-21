from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class LoginRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    identifier: str = Field(..., description="Email address or executive handle")
    passcode: str = Field(..., description="Executive passcode or password")
    rememberTrust: bool = Field(default=True)
    deviceFingerprint: Optional[str] = Field(default=None)


class RegisterRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    fullName: str = Field(..., min_length=2, description="Full Name")
    email: str = Field(..., description="Email address")
    password: str = Field(..., min_length=6, description="Password")
    title: Optional[str] = Field(default="Executive Member")
    preferredCurrency: str = Field(default="INR")


class UserProfileSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    name: str
    email: str
    role: str
    title: str
    avatarUrl: Optional[str] = None
    preferredCurrency: str = "INR"
    lastLogin: Optional[str] = None
    securityTier: str = "TIER_1_SOVEREIGN"


class LoginData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    accessToken: str
    expiresIn: int = 900
    user: UserProfileSchema


class AuthMeData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    name: str
    email: str
    role: str
    title: str
    preferredCurrency: str = "INR"
    currencySymbol: str = "₹"
    notificationsCount: int = 0
    hasAiCfoAccess: bool = True


class RequestAccessRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    fullName: str
    email: str
    organization: str
    estimatedAUM: str
    jurisdiction: str


class RequestAccessData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    referenceId: str
    status: str = "UNDER_REVIEW"
    message: str
