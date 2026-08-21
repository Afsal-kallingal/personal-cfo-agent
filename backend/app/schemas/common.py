from datetime import datetime, timezone
from typing import Any, Generic, List, Optional, TypeVar
from pydantic import BaseModel, ConfigDict, Field

T = TypeVar("T")


class PaginationMetadata(BaseModel):
    page: int = Field(default=1, ge=1)
    limit: int = Field(default=20, ge=1, le=100)
    totalRecords: int = 0
    totalPages: int = 0
    hasNextPage: bool = False
    hasPrevPage: bool = False


class ResponseMetadata(BaseModel):
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    requestId: Optional[str] = None
    currency: Optional[str] = "USD"
    version: Optional[str] = "1.0.0"


class ErrorDetail(BaseModel):
    field: Optional[str] = None
    issue: str


class ErrorPayload(BaseModel):
    code: str
    message: str
    details: List[ErrorDetail] = Field(default_factory=list)


class ApiResponse(BaseModel, Generic[T]):
    """Standard KRATOS API Response Envelope."""
    model_config = ConfigDict(populate_by_name=True)

    success: bool = True
    statusCode: int = 200
    data: T
    pagination: Optional[PaginationMetadata] = None
    metadata: ResponseMetadata = Field(default_factory=ResponseMetadata)


class ErrorResponse(BaseModel):
    """Standard KRATOS API Error Envelope."""
    model_config = ConfigDict(populate_by_name=True)

    success: bool = False
    statusCode: int
    error: ErrorPayload
    metadata: ResponseMetadata = Field(default_factory=ResponseMetadata)
