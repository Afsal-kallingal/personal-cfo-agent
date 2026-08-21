import uuid
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.budget import Budget
from app.repositories.base_repository import BaseRepository


class BudgetRepository(BaseRepository[Budget]):
    def __init__(self, session: AsyncSession):
        super().__init__(Budget, session)

    async def list_by_user(self, user_id: uuid.UUID) -> List[Budget]:
        result = await self.session.execute(
            select(Budget).where(Budget.user_id == user_id)
        )
        return list(result.scalars().all())
