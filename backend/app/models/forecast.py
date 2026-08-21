import uuid
from datetime import datetime, timezone
from decimal import Decimal
from sqlalchemy import DateTime, ForeignKey, JSON, Numeric, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class Forecast(Base):
    """Predictive wealth projection model snapshot."""
    __tablename__ = "forecasts"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    horizon: Mapped[str] = mapped_column(String(50), default="24_MONTHS")
    projected_total_gain_pct: Mapped[Decimal] = mapped_column(Numeric(6, 2), nullable=False)
    baseline_ending_aum: Mapped[Decimal] = mapped_column(Numeric(18, 2), nullable=False)
    confidence_interval_95: Mapped[dict] = mapped_column(JSON, nullable=False)
    quarters_data: Mapped[list] = mapped_column(JSON, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
