import uuid
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.asset import PortfolioAsset
from app.models.investment import Investment
from app.repositories.base_repository import BaseRepository


class InvestmentRepository(BaseRepository[Investment]):
    def __init__(self, session: AsyncSession):
        super().__init__(Investment, session)

    async def list_by_user(self, user_id: uuid.UUID) -> List[Investment]:
        result = await self.session.execute(
            select(Investment).where(Investment.user_id == user_id)
        )
        return list(result.scalars().all())

    async def list_portfolio_assets(self, user_id: uuid.UUID) -> List[PortfolioAsset]:
        result = await self.session.execute(
            select(PortfolioAsset).where(PortfolioAsset.user_id == user_id)
        )
        return list(result.scalars().all())
