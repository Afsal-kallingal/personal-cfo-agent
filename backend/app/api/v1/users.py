from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.user import UserResponse, UserUpdate
from app.services.user_service import UserService

router = APIRouter(prefix="/users", tags=["Users & Executive Profiles"])


@router.get("/me", response_model=ApiResponse[UserResponse], status_code=status.HTTP_200_OK)
async def get_user_profile(
    current_user: User = Depends(get_current_user),
) -> ApiResponse[UserResponse]:
    """Returns the authenticated user details."""
    return ApiResponse(
        data=UserResponse(
            id=str(current_user.id),
            email=current_user.email,
            full_name=current_user.full_name,
            title=current_user.title,
            role=current_user.role,
            preferred_currency=current_user.preferred_currency,
            avatar_url=current_user.avatar_url,
            is_active=current_user.is_active,
            created_at=current_user.created_at,
        )
    )


@router.patch("/me", response_model=ApiResponse[UserResponse], status_code=status.HTTP_200_OK)
async def update_user_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[UserResponse]:
    """Updates the authenticated user profile."""
    service = UserService(db)
    updated = await service.update_user(current_user, user_update)
    return ApiResponse(
        data=UserResponse(
            id=str(updated.id),
            email=updated.email,
            full_name=updated.full_name,
            title=updated.title,
            role=updated.role,
            preferred_currency=updated.preferred_currency,
            avatar_url=updated.avatar_url,
            is_active=updated.is_active,
            created_at=updated.created_at,
        )
    )
