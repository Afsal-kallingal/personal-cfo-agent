import uuid
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.financial_goal import WealthGoal
from app.models.financial_memory import UpcomingCommitment
from app.repositories.base_repository import BaseRepository


class GoalRepository(BaseRepository[WealthGoal]):
    def __init__(self, session: AsyncSession):
        super().__init__(WealthGoal, session)

    async def list_by_user(self, user_id: uuid.UUID) -> List[WealthGoal]:
        result = await self.session.execute(
            select(WealthGoal).where(WealthGoal.user_id == user_id)
        )
        return list(result.scalars().all())

    async def list_commitments_by_user(self, user_id: uuid.UUID) -> List[UpcomingCommitment]:
        result = await self.session.execute(
            select(UpcomingCommitment)
            .where(UpcomingCommitment.user_id == user_id)
            .order_by(UpcomingCommitment.due_date.asc())
        )
        return list(result.scalars().all())
