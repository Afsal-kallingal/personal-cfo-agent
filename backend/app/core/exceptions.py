from datetime import datetime, timezone
import uuid
from typing import Any, Dict, List, Optional
from fastapi import HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.core.config import settings


class AppException(HTTPException):
    """Base application exception following KRATOS API specifications."""

    def __init__(
        self,
        status_code: int = status.HTTP_400_BAD_REQUEST,
        code: str = "BAD_REQUEST",
        message: str = "An error occurred during request processing.",
        details: Optional[List[Dict[str, Any]]] = None,
    ):
        super().__init__(status_code=status_code, detail=message)
        self.code = code
        self.message = message
        self.details = details or []


class UnauthorizedException(AppException):
    def __init__(
        self,
        code: str = "AUTH_INVALID_CREDENTIALS",
        message: str = "Invalid credentials or unauthorized access.",
    ):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            code=code,
            message=message,
        )


class TokenExpiredException(AppException):
    def __init__(
        self,
        code: str = "AUTH_TOKEN_EXPIRED",
        message: str = "JWT access token has expired.",
    ):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            code=code,
            message=message,
        )


class ForbiddenException(AppException):
    def __init__(
        self,
        code: str = "AUTH_INSUFFICIENT_ROLE",
        message: str = "User does not have required Executive/Admin privileges.",
    ):
        super().__init__(
            status_code=status.HTTP_403_FORBIDDEN,
            code=code,
            message=message,
        )


class NotFoundException(AppException):
    def __init__(
        self,
        code: str = "RESOURCE_NOT_FOUND",
        message: str = "Target resource does not exist.",
    ):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            code=code,
            message=message,
        )


class ConflictException(AppException):
    def __init__(
        self,
        code: str = "IDEMPOTENCY_CONFLICT",
        message: str = "A request with this key or state is already executing or exists.",
    ):
        super().__init__(
            status_code=status.HTTP_409_CONFLICT,
            code=code,
            message=message,
        )


async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
    """Formats custom application exceptions into standard error response envelope."""
    request_id = request.headers.get("X-Request-ID", f"req_err_{uuid.uuid4().hex[:8]}")
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "statusCode": exc.status_code,
            "error": {
                "code": exc.code,
                "message": exc.message,
                "details": exc.details,
            },
            "metadata": {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "requestId": request_id,
            },
        },
    )


async def validation_exception_handler(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    """Formats Pydantic validation errors into standard error response envelope."""
    request_id = request.headers.get("X-Request-ID", f"req_err_{uuid.uuid4().hex[:8]}")
    details = []
    for err in exc.errors():
        field = ".".join(str(loc) for loc in err.get("loc", []) if loc != "body")
        details.append(
            {
                "field": field,
                "issue": err.get("msg", "Validation error"),
            }
        )

    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "success": False,
            "statusCode": status.HTTP_422_UNPROCESSABLE_ENTITY,
            "error": {
                "code": "VALIDATION_FAILED",
                "message": "Payload schema validation error.",
                "details": details,
            },
            "metadata": {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "requestId": request_id,
            },
        },
    )


async def general_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    """Catches unhandled errors and returns 500 envelope."""
    request_id = request.headers.get("X-Request-ID", f"req_err_{uuid.uuid4().hex[:8]}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "statusCode": status.HTTP_500_INTERNAL_SERVER_ERROR,
            "error": {
                "code": "INTERNAL_SERVER_ERROR",
                "message": "An unexpected server error occurred.",
                "details": [{"error": str(exc)}] if settings.DEBUG else [],
            },
            "metadata": {
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "requestId": request_id,
            },
        },
    )
