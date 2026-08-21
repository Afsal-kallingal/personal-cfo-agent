import uuid
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.account import UserAccount
from app.repositories.base_repository import BaseRepository


class AccountRepository(BaseRepository[UserAccount]):
    def __init__(self, session: AsyncSession):
        super().__init__(UserAccount, session)

    async def list_by_user(self, user_id: uuid.UUID) -> List[UserAccount]:
        result = await self.session.execute(
            select(UserAccount).where(UserAccount.user_id == user_id)
        )
        return list(result.scalars().all())
