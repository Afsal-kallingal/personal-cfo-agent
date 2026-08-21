import uuid
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.budget import Budget
from app.repositories.budget_repository import BudgetRepository
from app.schemas.budget import BudgetCreate


class BudgetService:
    def __init__(self, session: AsyncSession):
        self.budget_repo = BudgetRepository(session)

    async def list_budgets(self, user_id: uuid.UUID) -> List[Budget]:
        return await self.budget_repo.list_by_user(user_id)

    async def create_budget(self, user_id: uuid.UUID, data: BudgetCreate) -> Budget:
        budget = Budget(
            user_id=user_id,
            category=data.category,
            target_amount=data.target_amount,
            currency=data.currency,
            period=data.period,
            start_date=data.start_date,
            end_date=data.end_date,
        )
        return await self.budget_repo.create(budget)
