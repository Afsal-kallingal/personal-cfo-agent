from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.auth import (
    AuthMeData,
    LoginData,
    LoginRequest,
    RegisterRequest,
    RequestAccessData,
    RequestAccessRequest,
)
from app.schemas.common import ApiResponse
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["Auth & Identity"])


@router.post("/login", response_model=ApiResponse[LoginData], status_code=status.HTTP_200_OK)
async def login(
    req: LoginRequest,
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[LoginData]:
    """Authenticates an executive or administrator into the KRATOS Private Wealth OS."""
    service = AuthService(db)
    data = await service.login(req)
    return ApiResponse(data=data)


@router.post("/register", response_model=ApiResponse[LoginData], status_code=status.HTTP_201_CREATED)
async def register(
    req: RegisterRequest,
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[LoginData]:
    """Registers a new user on the KRATOS platform and provisions initial account."""
    service = AuthService(db)
    data = await service.register(req)
    return ApiResponse(statusCode=201, data=data)


@router.get("/me", response_model=ApiResponse[AuthMeData], status_code=status.HTTP_200_OK)
async def get_me(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[AuthMeData]:
    """Fetches the currently authenticated session profile."""
    service = AuthService(db)
    data = await service.get_current_profile(str(current_user.id))
    return ApiResponse(data=data)


@router.post(
    "/request-access",
    response_model=ApiResponse[RequestAccessData],
    status_code=status.HTTP_201_CREATED,
)
async def request_access(
    req: RequestAccessRequest,
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[RequestAccessData]:
    """Submits an application for private wealth management access."""
    service = AuthService(db)
    data = await service.request_access(req)
    return ApiResponse(statusCode=201, data=data)
