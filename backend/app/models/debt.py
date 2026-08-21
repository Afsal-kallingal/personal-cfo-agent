import uuid
from datetime import date, datetime, timezone
from decimal import Decimal
from sqlalchemy import Date, DateTime, ForeignKey, Numeric, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class Debt(Base):
    """Debt, credit facility, mortgage, or institutional loan entity."""
    __tablename__ = "debts"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    lender: Mapped[str] = mapped_column(String(255), nullable=False)
    debt_type: Mapped[str] = mapped_column(String(50), default="MORTGAGE")  # MORTGAGE, CREDIT_LINE, TERM_LOAN
    principal_amount: Mapped[Decimal] = mapped_column(Numeric(18, 2), nullable=False)
    remaining_balance: Mapped[Decimal] = mapped_column(Numeric(18, 2), nullable=False)
    interest_rate_pct: Mapped[Decimal] = mapped_column(Numeric(5, 2), nullable=False)
    monthly_payment: Mapped[Decimal] = mapped_column(Numeric(18, 2), nullable=False)
    currency: Mapped[str] = mapped_column(String(3), default="USD")
    maturity_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    status: Mapped[str] = mapped_column(String(50), default="ACTIVE")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
