import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.investment_repository import InvestmentRepository
from app.schemas.asset import AssetClassHoldingSchema, HoldingsResponseData, WealthHoldingSchema


class InvestmentService:
    def __init__(self, session: AsyncSession):
        self.invest_repo = InvestmentRepository(session)

    async def get_wealth_holdings(self, user_id: uuid.UUID) -> HoldingsResponseData:
        return HoldingsResponseData(
            totalPortfolioAUM=42800000.00,
            unrealizedGainYTD=1027200.00,
            unrealizedGainPct=2.4,
            assetClasses=[
                AssetClassHoldingSchema(
                    id="ac_equities",
                    name="Public & Tech Equities",
                    valuation=27820000.00,
                    allocationPct=65.0,
                    yieldRatePct=4.8,
                    riskRating="MODERATE",
                    holdings=[
                        WealthHoldingSchema(ticker="AAPL", name="Apple Inc.", shares=45000, price=228.50, value=10282500, gainPct=18.2),
                        WealthHoldingSchema(ticker="NVDA", name="NVIDIA Corp.", shares=38000, price=142.20, value=5403600, gainPct=44.6),
                        WealthHoldingSchema(ticker="MSFT", name="Microsoft Corp.", shares=22000, price=445.10, value=9792200, gainPct=12.8),
                        WealthHoldingSchema(ticker="AMZN", name="Amazon.com Inc.", shares=12000, price=195.10, value=2341200, gainPct=8.4),
                    ],
                ),
                AssetClassHoldingSchema(
                    id="ac_real_estate",
                    name="Prime Real Estate Holdings",
                    valuation=10700000.00,
                    allocationPct=25.0,
                    yieldRatePct=6.2,
                    riskRating="LOW_CONSERVATIVE",
                    holdings=[
                        WealthHoldingSchema(ticker="PROP-ALPINE", name="Alpine Luxury Chalet, St. Moritz", value=6200000, gainPct=9.4),
                        WealthHoldingSchema(ticker="PROP-MAYFAIR", name="Mayfair Commercial Residency, London", value=4500000, gainPct=7.1),
                    ],
                ),
                AssetClassHoldingSchema(
                    id="ac_cash",
                    name="Treasuries & Sovereign Liquidity",
                    valuation=4280000.00,
                    allocationPct=10.0,
                    yieldRatePct=5.1,
                    riskRating="RISK_FREE",
                    holdings=[
                        WealthHoldingSchema(ticker="US-T-4W", name="US Treasury 4-Week Bills", value=3000000, gainPct=5.2),
                        WealthHoldingSchema(ticker="SWISS-CHF", name="Swiss Franc Cash Liquidity Reserve", value=1280000, gainPct=1.8),
                    ],
                ),
            ],
        )
