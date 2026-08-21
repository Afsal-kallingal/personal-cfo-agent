import uuid
from typing import List, Optional, Tuple
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from app.models.transaction import Transaction
from app.repositories.base_repository import BaseRepository


class TransactionRepository(BaseRepository[Transaction]):
    def __init__(self, session: AsyncSession):
        super().__init__(Transaction, session)

    async def list_by_user_paginated(
        self,
        user_id: uuid.UUID,
        category: Optional[str] = None,
        search: Optional[str] = None,
        status: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
    ) -> Tuple[List[Transaction], int]:
        query = select(Transaction).options(selectinload(Transaction.account)).where(Transaction.user_id == user_id)

        if category and category != "ALL":
            query = query.where(Transaction.category == category)
        if status and status != "ALL":
            query = query.where(Transaction.status == status)
        if search:
            query = query.where(Transaction.title.ilike(f"%{search}%"))

        count_query = select(func.count()).select_from(
            select(Transaction.id).where(Transaction.user_id == user_id).subquery()
        )
        total_records = (await self.session.execute(count_query)).scalar_one()

        offset = (page - 1) * limit
        query = query.order_by(Transaction.transaction_date.desc()).offset(offset).limit(limit)
        results = (await self.session.execute(query)).scalars().all()

        return list(results), total_records
