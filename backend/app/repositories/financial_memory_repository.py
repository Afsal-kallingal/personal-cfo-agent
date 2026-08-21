import uuid
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.financial_memory import FinancialMemory
from app.repositories.base_repository import BaseRepository


class FinancialMemoryRepository(BaseRepository[FinancialMemory]):
    def __init__(self, session: AsyncSession):
        super().__init__(FinancialMemory, session)

    async def list_by_user(self, user_id: uuid.UUID, limit: int = 50) -> List[FinancialMemory]:
        result = await self.session.execute(
            select(FinancialMemory)
            .where(FinancialMemory.user_id == user_id)
            .order_by(FinancialMemory.logged_at.desc())
            .limit(limit)
        )
        return list(result.scalars().all())
