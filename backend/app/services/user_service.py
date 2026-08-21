import uuid
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.security import get_password_hash
from app.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate, UserUpdate


class UserService:
    def __init__(self, session: AsyncSession):
        self.user_repo = UserRepository(session)

    async def get_user(self, user_id: uuid.UUID | str) -> Optional[User]:
        return await self.user_repo.get_by_id(user_id)

    async def create_user(self, user_in: UserCreate) -> User:
        user = User(
            email=user_in.email,
            passcode_hash=get_password_hash(user_in.passcode),
            full_name=user_in.full_name,
            title=user_in.title,
            role=user_in.role,
            preferred_currency=user_in.preferred_currency,
            avatar_url=user_in.avatar_url,
        )
        return await self.user_repo.create(user)

    async def update_user(self, user: User, user_in: UserUpdate) -> User:
        if user_in.full_name is not None:
            user.full_name = user_in.full_name
        if user_in.title is not None:
            user.title = user_in.title
        if user_in.preferred_currency is not None:
            user.preferred_currency = user_in.preferred_currency
        if user_in.avatar_url is not None:
            user.avatar_url = user_in.avatar_url
        return await self.user_repo.update(user)
