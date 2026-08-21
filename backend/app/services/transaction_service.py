from datetime import datetime, timezone
from decimal import Decimal
from typing import List, Optional, Tuple
import uuid
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.account import UserAccount
from app.models.transaction import Transaction, TransactionStatus, TransactionType
from app.repositories.transaction_repository import TransactionRepository
from app.schemas.transaction import AffectedBalances, TransactionCreateData, TransactionCreateRequest, TransactionItem
from app.utils.datetime import format_executive_timestamp


class TransactionService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.tx_repo = TransactionRepository(session)

    async def get_transactions(
        self,
        user_id: uuid.UUID,
        category: Optional[str] = None,
        search: Optional[str] = None,
        status: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
    ) -> Tuple[List[TransactionItem], int]:
        txs, total = await self.tx_repo.list_by_user_paginated(
            user_id=user_id,
            category=category,
            search=search,
            status=status,
            page=page,
            limit=limit,
        )

        items = []
        for tx in txs:
            items.append(
                TransactionItem(
                    id=str(tx.id),
                    title=tx.title,
                    category=tx.category,
                    account=tx.account.institution_name if tx.account else "Primary Operating Account",
                    timestamp=format_executive_timestamp(tx.transaction_date),
                    rawDate=tx.transaction_date.isoformat(),
                    amount=float(tx.amount),
                    currency=tx.currency or "INR",
                    type=tx.type.value if hasattr(tx.type, "value") else str(tx.type),
                    status=tx.status.value if hasattr(tx.status, "value") else str(tx.status),
                    icon="payments" if (tx.type.value if hasattr(tx.type, "value") else str(tx.type)) == "INFLOW" else "receipt_long",
                )
            )
        return items, total

    async def create_transaction(
        self,
        user_id: uuid.UUID,
        req: TransactionCreateRequest,
    ) -> TransactionCreateData:
        tx_type = TransactionType.INFLOW if req.type.upper() == "INFLOW" else TransactionType.OUTFLOW
        amount_dec = Decimal(str(abs(req.amount)))
        if tx_type == TransactionType.OUTFLOW:
            amount_dec = -amount_dec

        # Try linking account
        account_id = None
        if req.account:
            acc_res = await self.session.execute(
                select(UserAccount.id)
                .where(UserAccount.user_id == user_id)
                .where(UserAccount.institution_name.ilike(f"%{req.account}%"))
            )
            account_id = acc_res.scalars().first()

        tx = Transaction(
            user_id=user_id,
            account_id=account_id,
            title=req.title.strip(),
            category=req.category.strip().upper(),
            amount=amount_dec,
            currency=req.currency or "INR",
            type=tx_type,
            status=TransactionStatus.COMPLETED,
            transaction_date=datetime.now(timezone.utc),
            notes=req.notes,
            tags=req.tags or [],
        )
        created_tx = await self.tx_repo.create(tx)

        return TransactionCreateData(
            id=str(created_tx.id),
            title=created_tx.title,
            amount=float(created_tx.amount),
            status=created_tx.status.value if hasattr(created_tx.status, "value") else str(created_tx.status),
            createdAt=created_tx.created_at.isoformat(),
            affectedBalances=AffectedBalances(
                cashPosition=0.00,
                monthlyBurn=float(abs(created_tx.amount)),
            ),
        )

    async def delete_transaction(self, user_id: uuid.UUID, tx_id: str) -> bool:
        try:
            t_uuid = uuid.UUID(tx_id)
        except ValueError:
            return False
        await self.session.execute(
            delete(Transaction)
            .where(Transaction.id == t_uuid)
            .where(Transaction.user_id == user_id)
        )
        await self.session.commit()
        return True
