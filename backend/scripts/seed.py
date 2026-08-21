import asyncio
from datetime import date, datetime, timezone
from decimal import Decimal
import os
import sys
import uuid

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from sqlalchemy import delete, text
from app.core.database import async_session_maker, engine
from app.core.security import get_password_hash
from app.models.account import UserAccount
from app.models.ai_conversation import AIConversation, AIInsight, AIMessage
from app.models.asset import AssetClassType, PortfolioAsset
from app.models.budget import Budget
from app.models.financial_goal import WealthGoal
from app.models.financial_memory import FinancialMemory, UpcomingCommitment
from app.models.recurring_payment import RecurringPayment
from app.models.transaction import Transaction, TransactionStatus, TransactionType
from app.models.user import User, UserRole


async def seed_master_data() -> None:
    """Wipes all mock data and seeds the single master user: afsalkallingal7@gmail.com with clean INR setup."""
    async with async_session_maker() as session:
        print("🧹 Cleaning existing test data from Neon PostgreSQL database...")
        await session.execute(delete(AIMessage))
        await session.execute(delete(AIConversation))
        await session.execute(delete(FinancialMemory))
        await session.execute(delete(AIInsight))
        await session.execute(delete(UpcomingCommitment))
        await session.execute(delete(WealthGoal))
        await session.execute(delete(PortfolioAsset))
        await session.execute(delete(RecurringPayment))
        await session.execute(delete(Budget))
        await session.execute(delete(Transaction))
        await session.execute(delete(UserAccount))
        await session.execute(delete(User))
        await session.commit()

        print("🌱 Creating Master User: afsalkallingal7@gmail.com (Afsal Kallingal)...")
        user_id = uuid.uuid4()
        master_user = User(
            id=user_id,
            email="afsalkallingal7@gmail.com",
            passcode_hash=get_password_hash("inapp@281088"),
            full_name="Afsal Kallingal",
            title="Chief Financial Officer & Founder",
            role=UserRole.EXECUTIVE_CFO,
            preferred_currency="INR",
            avatar_url="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
        )
        session.add(master_user)
        await session.flush()

        # 1. Accounts in INR
        acc1 = UserAccount(
            id=uuid.uuid4(),
            user_id=user_id,
            institution_name="HDFC Bank - Primary Operating",
            account_number_mask="•••• 4109",
            account_type="Savings",
            current_balance=Decimal("485000.00"),
            currency="INR",
            is_liquid=True,
        )
        acc2 = UserAccount(
            id=uuid.uuid4(),
            user_id=user_id,
            institution_name="ICICI Bank - Wealth Reserve",
            account_number_mask="•••• 8821",
            account_type="Checking",
            current_balance=Decimal("1250000.00"),
            currency="INR",
            is_liquid=True,
        )
        acc3 = UserAccount(
            id=uuid.uuid4(),
            user_id=user_id,
            institution_name="SBI - Sovereign Fixed Reserve",
            account_number_mask="•••• 1045",
            account_type="Treasury",
            current_balance=Decimal("2500000.00"),
            currency="INR",
            is_liquid=True,
        )
        session.add_all([acc1, acc2, acc3])
        await session.flush()

        # 2. Fixed Monthly Recurring Expenses (Rent, EMI, Utilities, Subscriptions)
        rec1 = RecurringPayment(
            user_id=user_id,
            account_id=acc1.id,
            title="House Rent",
            payee="Property Owner",
            category="HOUSING",
            amount=Decimal("45000.00"),
            currency="INR",
            frequency="MONTHLY",
            next_billing_date=date(2026, 9, 5),
            is_active=True,
            auto_pay=True,
        )
        rec2 = RecurringPayment(
            user_id=user_id,
            account_id=acc1.id,
            title="Car Loan EMI",
            payee="HDFC Auto Finance",
            category="TRANSPORT",
            amount=Decimal("28500.00"),
            currency="INR",
            frequency="MONTHLY",
            next_billing_date=date(2026, 9, 10),
            is_active=True,
            auto_pay=True,
        )
        rec3 = RecurringPayment(
            user_id=user_id,
            account_id=acc1.id,
            title="Broadband, Cloud & Utilities",
            payee="Airtel & Utility Board",
            category="UTILITIES",
            amount=Decimal("3500.00"),
            currency="INR",
            frequency="MONTHLY",
            next_billing_date=date(2026, 9, 15),
            is_active=True,
            auto_pay=True,
        )
        rec4 = RecurringPayment(
            user_id=user_id,
            account_id=acc1.id,
            title="Staff & Household Management",
            payee="Staff Accounts",
            category="STAFF",
            amount=Decimal("18000.00"),
            currency="INR",
            frequency="MONTHLY",
            next_billing_date=date(2026, 9, 1),
            is_active=True,
            auto_pay=False,
        )
        rec5 = RecurringPayment(
            user_id=user_id,
            account_id=acc2.id,
            title="Health & Term Insurance",
            payee="HDFC Life Insurance",
            category="INSURANCE",
            amount=Decimal("6200.00"),
            currency="INR",
            frequency="MONTHLY",
            next_billing_date=date(2026, 9, 20),
            is_active=True,
            auto_pay=True,
        )
        session.add_all([rec1, rec2, rec3, rec4, rec5])

        # 3. This Month Transactions (Incomes & Expenses in INR)
        now = datetime.now(timezone.utc)
        tx1 = Transaction(
            user_id=user_id,
            account_id=acc1.id,
            title="Executive Salary / Business Draw",
            category="SALARY",
            amount=Decimal("250000.00"),
            currency="INR",
            type=TransactionType.INFLOW,
            status=TransactionStatus.COMPLETED,
            transaction_date=now,
            notes="August monthly executive disbursement",
        )
        tx2 = Transaction(
            user_id=user_id,
            account_id=acc2.id,
            title="Consulting & Advisory Retainer",
            category="CONSULTING",
            amount=Decimal("85000.00"),
            currency="INR",
            type=TransactionType.INFLOW,
            status=TransactionStatus.COMPLETED,
            transaction_date=now,
            notes="Quarterly advisory payout",
        )
        tx3 = Transaction(
            user_id=user_id,
            account_id=acc1.id,
            title="House Rent - August",
            category="HOUSING",
            amount=Decimal("-45000.00"),
            currency="INR",
            type=TransactionType.OUTFLOW,
            status=TransactionStatus.COMPLETED,
            transaction_date=now,
            notes="Monthly residential lease",
        )
        tx4 = Transaction(
            user_id=user_id,
            account_id=acc1.id,
            title="Car Loan EMI - August",
            category="TRANSPORT",
            amount=Decimal("-28500.00"),
            currency="INR",
            type=TransactionType.OUTFLOW,
            status=TransactionStatus.COMPLETED,
            transaction_date=now,
            notes="Vehicle EMI payment",
        )
        tx5 = Transaction(
            user_id=user_id,
            account_id=acc1.id,
            title="Groceries & Supermarket Supplies",
            category="GROCERIES",
            amount=Decimal("-14200.00"),
            currency="INR",
            type=TransactionType.OUTFLOW,
            status=TransactionStatus.COMPLETED,
            transaction_date=now,
            notes="Monthly home supplies",
        )
        tx6 = Transaction(
            user_id=user_id,
            account_id=acc1.id,
            title="Fuel & Expressway Fastag",
            category="TRANSPORT",
            amount=Decimal("-5400.00"),
            currency="INR",
            type=TransactionType.OUTFLOW,
            status=TransactionStatus.COMPLETED,
            transaction_date=now,
        )
        tx7 = Transaction(
            user_id=user_id,
            account_id=acc1.id,
            title="Family Dining & Outing",
            category="DINING",
            amount=Decimal("-6800.00"),
            currency="INR",
            type=TransactionType.OUTFLOW,
            status=TransactionStatus.COMPLETED,
            transaction_date=now,
        )
        session.add_all([tx1, tx2, tx3, tx4, tx5, tx6, tx7])

        # 4. Wealth Goals in INR
        g1 = WealthGoal(
            user_id=user_id,
            name="Emergency Reserve Fund",
            category="EMERGENCY_RESERVE",
            target_amount=Decimal("1500000.00"),
            current_amount=Decimal("1250000.00"),
            deadline_date=date(2026, 12, 31),
            status="HEALTHY",
            color_hex="#10b981",
        )
        g2 = WealthGoal(
            user_id=user_id,
            name="Real Estate Investment Allocation",
            category="REAL_ESTATE",
            target_amount=Decimal("5000000.00"),
            current_amount=Decimal("2500000.00"),
            deadline_date=date(2027, 6, 30),
            status="ON_TRACK",
            color_hex="#d4af37",
        )
        session.add_all([g1, g2])

        # 5. Upcoming Commitments
        c1 = UpcomingCommitment(
            user_id=user_id,
            title="Quarterly Advance Tax Payment",
            entity_name="Income Tax Department",
            amount=Decimal("75000.00"),
            currency="INR",
            due_date=date(2026, 9, 15),
            is_urgent=True,
            status="SCHEDULED",
            account_origin="HDFC Primary Operating",
        )
        c2 = UpcomingCommitment(
            user_id=user_id,
            title="Annual Vehicle Insurance Renewal",
            entity_name="ICICI Lombard",
            amount=Decimal("32000.00"),
            currency="INR",
            due_date=date(2026, 10, 5),
            is_urgent=False,
            status="SCHEDULED",
            account_origin="ICICI Wealth Reserve",
        )
        session.add_all([c1, c2])

        await session.commit()
        print("✅ Neon PostgreSQL database cleanly reset and re-seeded with Afsal Kallingal master profile in INR (₹)!")


if __name__ == "__main__":
    asyncio.run(seed_master_data())
