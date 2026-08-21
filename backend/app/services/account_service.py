import uuid
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.account import UserAccount
from app.repositories.account_repository import AccountRepository
from app.schemas.account import AccountCreate


class AccountService:
    def __init__(self, session: AsyncSession):
        self.account_repo = AccountRepository(session)

    async def list_user_accounts(self, user_id: uuid.UUID) -> List[UserAccount]:
        return await self.account_repo.list_by_user(user_id)

    async def create_account(self, user_id: uuid.UUID, data: AccountCreate) -> UserAccount:
        account = UserAccount(
            user_id=user_id,
            institution_name=data.institution_name,
            account_number_mask=data.account_number_mask,
            account_type=data.account_type,
            current_balance=data.current_balance,
            currency=data.currency,
            is_liquid=data.is_liquid,
        )
        return await self.account_repo.create(account)
