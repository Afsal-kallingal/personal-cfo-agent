import enum
import uuid
from datetime import datetime, timezone
from decimal import Decimal
from typing import Optional
from sqlalchemy import DateTime, Enum, ForeignKey, Numeric, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base


class AssetClassType(str, enum.Enum):
    EQUITIES = "EQUITIES"
    REAL_ESTATE = "REAL_ESTATE"
    CASH = "CASH"
    PRIVATE_EQUITY = "PRIVATE_EQUITY"
    FIXED_INCOME = "FIXED_INCOME"
    COMMODITIES = "COMMODITIES"


class PortfolioAsset(Base):
    """Institutional portfolio asset & holding entity."""
    __tablename__ = "portfolio_assets"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    asset_class: Mapped[AssetClassType] = mapped_column(
        Enum(AssetClassType, native_enum=False), nullable=False, index=True
    )
    ticker: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    asset_name: Mapped[str] = mapped_column(String(255), nullable=False)
    quantity: Mapped[Decimal] = mapped_column(Numeric(18, 4), default=Decimal("1.0000"))
    unit_purchase_price: Mapped[Optional[Decimal]] = mapped_column(Numeric(18, 2), nullable=True)
    current_unit_price: Mapped[Optional[Decimal]] = mapped_column(Numeric(18, 2), nullable=True)
    total_valuation: Mapped[Decimal] = mapped_column(Numeric(18, 2), nullable=False)
    currency: Mapped[str] = mapped_column(String(3), default="USD")
    unrealized_gain_pct: Mapped[Optional[Decimal]] = mapped_column(Numeric(6, 2), nullable=True)
    risk_level: Mapped[str] = mapped_column(String(50), default="MODERATE")
    last_priced_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    # Relationships
    user = relationship("User", back_populates="portfolio_assets")
