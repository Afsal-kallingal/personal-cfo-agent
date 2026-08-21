import uuid
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.ai_conversation import AIInsight, InsightStatus
from app.repositories.base_repository import BaseRepository


class InsightRepository(BaseRepository[AIInsight]):
    def __init__(self, session: AsyncSession):
        super().__init__(AIInsight, session)

    async def list_active_by_user(self, user_id: uuid.UUID) -> List[AIInsight]:
        result = await self.session.execute(
            select(AIInsight)
            .where(
                AIInsight.user_id == user_id,
                AIInsight.status.in_([InsightStatus.DETECTED, InsightStatus.REVIEWED]),
            )
            .order_by(AIInsight.confidence_score.desc())
        )
        return list(result.scalars().all())
