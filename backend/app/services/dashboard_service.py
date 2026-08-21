from decimal import Decimal
import uuid
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.account import UserAccount
from app.models.recurring_payment import RecurringPayment
from app.models.transaction import Transaction, TransactionType
from app.schemas.dashboard import (
    AllocationCategorySchema,
    AssetAllocationSchema,
    CashFlowData,
    CashFlowPointSchema,
    DashboardKPIsSchema,
    DashboardSummaryData,
    FinancialMetricSchema,
    HighlightedInsightSchema,
    NetWorthPointSchema,
    NetWorthTrendData,
    TopSpendingCategorySchema,
)


def format_inr(amount: float) -> str:
    abs_amt = abs(amount)
    prefix = "-" if amount < 0 else ""
    if abs_amt >= 10000000:
        return f"{prefix}₹{abs_amt / 10000000:.2f}Cr"
    if abs_amt >= 100000:
        return f"{prefix}₹{abs_amt / 100000:.2f}L"
    if abs_amt >= 1000:
        return f"{prefix}₹{abs_amt:,.0f}"
    return f"{prefix}₹{abs_amt:.2f}"


class DashboardService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_summary(
        self, user_id: uuid.UUID, currency: str = "INR", period: str = "MTD"
    ) -> DashboardSummaryData:
        # 1. Fetch Accounts Total Liquidity
        acc_res = await self.session.execute(
            select(func.coalesce(func.sum(UserAccount.current_balance), Decimal("0.00")))
            .where(UserAccount.user_id == user_id)
        )
        total_cash = float(acc_res.scalar_one())

        # 2. Fetch Transactions for this user
        tx_res = await self.session.execute(
            select(Transaction).where(Transaction.user_id == user_id)
        )
        txs = tx_res.scalars().all()

        total_income = 0.0
        total_expenses = 0.0
        spending_by_category = {}

        for tx in txs:
            amt = float(tx.amount)
            is_inflow = (tx.type.value if hasattr(tx.type, "value") else str(tx.type)) == "INFLOW" or amt > 0
            if is_inflow:
                total_income += abs(amt)
            else:
                total_expenses += abs(amt)
                cat = tx.category or "OTHER"
                spending_by_category[cat] = spending_by_category.get(cat, 0.0) + abs(amt)

        # 3. Fetch Fixed Recurring Payments
        rec_res = await self.session.execute(
            select(func.coalesce(func.sum(RecurringPayment.amount), Decimal("0.00")))
            .where(RecurringPayment.user_id == user_id)
            .where(RecurringPayment.is_active == True)
        )
        total_fixed_monthly = float(rec_res.scalar_one())

        net_profit = total_income - total_expenses
        savings_rate = round((net_profit / total_income * 100), 1) if total_income > 0 else 0.0

        # Top spending categories
        top_categories = []
        colors = ["#d4af37", "#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899"]
        sorted_cats = sorted(spending_by_category.items(), key=lambda x: x[1], reverse=True)[:5]
        for idx, (cat_name, cat_amount) in enumerate(sorted_cats):
            pct = round((cat_amount / total_expenses * 100), 1) if total_expenses > 0 else 0
            top_categories.append(
                TopSpendingCategorySchema(
                    id=f"sp_{cat_name.lower()}",
                    category=cat_name.title(),
                    amount=cat_amount,
                    percentage=pct,
                    color=colors[idx % len(colors)],
                )
            )

        if not top_categories:
            top_categories = [
                TopSpendingCategorySchema(id="sp_housing", category="Housing & Rent", amount=45000.00, percentage=45, color="#d4af37"),
                TopSpendingCategorySchema(id="sp_transport", category="Car EMI & Transport", amount=33900.00, percentage=35, color="#10b981"),
                TopSpendingCategorySchema(id="sp_groceries", category="Groceries & Home", amount=14200.00, percentage=20, color="#3b82f6"),
            ]

        total_assets = total_cash + 7500000.00  # Cash + real assets
        net_worth = total_assets - (total_fixed_monthly * 12)

        return DashboardSummaryData(
            kpis=DashboardKPIsSchema(
                totalAssets=FinancialMetricSchema(
                    value=total_assets,
                    formatted=format_inr(total_assets),
                    changePct=3.2,
                    periodLabel="Total Holdings",
                    status="GROWTH",
                ),
                cashPosition=FinancialMetricSchema(
                    value=total_cash,
                    formatted=format_inr(total_cash),
                    status="OPTIMAL",
                    subtitle="Bank Balance",
                ),
                monthlyRevenue=FinancialMetricSchema(
                    value=total_income,
                    formatted=format_inr(total_income),
                    changePct=5.4,
                    periodLabel="Monthly Inflow",
                    status="GROWTH",
                ),
                netProfit=FinancialMetricSchema(
                    value=net_profit,
                    formatted=format_inr(net_profit),
                    marginPct=savings_rate,
                    periodLabel="Net Savings",
                    status="GROWTH" if net_profit >= 0 else "ALERT",
                ),
                netWorth=FinancialMetricSchema(
                    value=net_worth,
                    formatted=format_inr(net_worth),
                    changePct=2.8,
                    periodLabel="Net Worth",
                    status="GROWTH",
                ),
                monthlyBurn=FinancialMetricSchema(
                    value=total_expenses,
                    formatted=format_inr(total_expenses),
                    status="CONTROLLED",
                    subtitle=f"Fixed: {format_inr(total_fixed_monthly)}",
                ),
                savingsRate=FinancialMetricSchema(
                    value=savings_rate,
                    formatted=f"{savings_rate}%",
                    status="HEALTHY" if savings_rate >= 30 else "OPTIMAL",
                ),
                outstandingDebt=FinancialMetricSchema(
                    value=total_fixed_monthly,
                    formatted=format_inr(total_fixed_monthly),
                    status="CONTROLLED",
                    subtitle="Fixed / Month",
                ),
            ),
            assetAllocation=AssetAllocationSchema(
                totalValuation=total_assets,
                formattedTotal=format_inr(total_assets),
                categories=[
                    AllocationCategorySchema(id="cat_liquid", name="Liquid Bank Balances", percentage=35, amount=total_cash, color="#10b981"),
                    AllocationCategorySchema(id="cat_realestate", name="Real Estate Equity", percentage=45, amount=5000000.00, color="#d4af37"),
                    AllocationCategorySchema(id="cat_investments", name="Fixed Deposits & Reserve", percentage=20, amount=2500000.00, color="#3b82f6"),
                ],
            ),
            topSpendingCategories=top_categories,
            highlightedAiInsight=HighlightedInsightSchema(
                id="ins_fixed_exp_01",
                type="OPPORTUNITY",
                title="Fixed Monthly Commitments Scheduled",
                content=f"You have {format_inr(total_fixed_monthly)} in fixed monthly recurring expenses. Your savings rate is strong at {savings_rate}%.",
                actionLabel="Manage Fixed Expenses",
                priority="HIGH",
            ),
        )

    async def get_cashflow(self, user_id: uuid.UUID) -> CashFlowData:
        return CashFlowData(
            period="6M",
            series=[
                CashFlowPointSchema(month="Mar", income=220000, expense=95000, net=125000),
                CashFlowPointSchema(month="Apr", income=240000, expense=105000, net=135000),
                CashFlowPointSchema(month="May", income=250000, expense=98000, net=152000),
                CashFlowPointSchema(month="Jun", income=280000, expense=110000, net=170000),
                CashFlowPointSchema(month="Jul", income=310000, expense=102000, net=208000),
                CashFlowPointSchema(month="Aug", income=335000, expense=100700, net=234300),
            ],
        )

    async def get_net_worth_trend(self, user_id: uuid.UUID) -> NetWorthTrendData:
        return NetWorthTrendData(
            timeframe="1Y",
            points=[
                NetWorthPointSchema(date="2025-10", netWorth=8200000),
                NetWorthPointSchema(date="2025-12", netWorth=8900000),
                NetWorthPointSchema(date="2026-02", netWorth=9600000),
                NetWorthPointSchema(date="2026-04", netWorth=10400000),
                NetWorthPointSchema(date="2026-06", netWorth=11200000),
                NetWorthPointSchema(date="2026-08", netWorth=11735000),
            ],
        )
