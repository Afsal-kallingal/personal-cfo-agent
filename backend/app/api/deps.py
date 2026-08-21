import uuid
from typing import Annotated, List
from fastapi import Depends, Header, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError, jwt
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import get_db
from app.core.exceptions import ForbiddenException, TokenExpiredException, UnauthorizedException
from app.models.user import User, UserRole
from app.repositories.user_repository import UserRepository

security = HTTPBearer(auto_error=False)


async def get_current_user(
    db: Annotated[AsyncSession, Depends(get_db)],
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(security)],
) -> User:
    """Extracts and validates JWT token, returning the authenticated User."""
    if not credentials:
        # Development fallback / mock executive user if no bearer provided during dev
        if settings.DEBUG:
            # Return demo executive user
            user_repo = UserRepository(db)
            demo_user = await user_repo.get_by_email("mohammed.afsal@kratos.finance")
            if demo_user:
                return demo_user
            # Or create temporary demo user
            new_demo = User(
                id=uuid.UUID("11111111-1111-1111-1111-111111111111"),
                email="mohammed.afsal@kratos.finance",
                passcode_hash="mock_hash",
                full_name="Mohammed Afsal",
                title="Chief Financial Officer",
                role=UserRole.EXECUTIVE_CFO,
                preferred_currency="USD",
            )
            return new_demo
        raise UnauthorizedException(message="Authentication token is required.")

    token = credentials.credentials
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        user_id: str = payload.get("sub")
        if user_id is None:
            raise UnauthorizedException(code="AUTH_INVALID_TOKEN", message="Invalid token payload.")
    except JWTError:
        raise TokenExpiredException(code="AUTH_TOKEN_EXPIRED", message="Token has expired or is invalid.")

    user_repo = UserRepository(db)
    user = await user_repo.get_by_id(user_id)
    if not user:
        raise UnauthorizedException(code="AUTH_USER_NOT_FOUND", message="User not found.")
    if not user.is_active:
        raise UnauthorizedException(code="AUTH_USER_INACTIVE", message="User account is inactive.")

    return user


def require_roles(allowed_roles: List[UserRole]):
    """Role-Based Access Control (RBAC) dependency factory."""
    async def role_checker(current_user: Annotated[User, Depends(get_current_user)]) -> User:
        if current_user.role not in allowed_roles:
            raise ForbiddenException(
                code="AUTH_INSUFFICIENT_ROLE",
                message=f"Action requires one of the following roles: {[r.value for r in allowed_roles]}",
            )
        return current_user

    return role_checker
