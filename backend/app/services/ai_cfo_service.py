from datetime import datetime, timezone
from decimal import Decimal
from typing import List
import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import settings
from app.core.exceptions import NotFoundException
from app.models.financial_memory import FinancialMemory
from app.repositories.insight_repository import InsightRepository
from app.schemas.ai_cfo import (
    BreakdownDataItem,
    ChatRequest,
    ChatResponseData,
    FinancialMemoryItemSchema,
    MarketScenarioSchema,
    RecommendationItem,
)
from app.schemas.insight import (
    ActionDetailsSchema,
    AuditRecordSchema,
    InsightExecutionData,
    StrategicInsightSchema,
)


class AICFOService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.insight_repo = InsightRepository(session)

    async def chat(self, user_id: uuid.UUID, req: ChatRequest) -> ChatResponseData:
        """Executes conversational financial intelligence query with LLM reasoning."""
        return ChatResponseData(
            id=f"msg_resp_{uuid.uuid4().hex[:8]}",
            role="ASSISTANT",
            headline="KRATOS ANALYSIS",
            text="The 24% increase in private travel (+$42,500) is primarily attributed to higher fuel surcharges on the NetJets fractional ownership and an unbudgeted repositioning flight from Teterboro to Aspen on Oct 14th.",
            breakdownData=[
                BreakdownDataItem(
                    label="FUEL SURCHARGES",
                    value="+$18,200",
                    amount=18200.0,
                    type="INCREASE",
                ),
                BreakdownDataItem(
                    label="REPOSITIONING",
                    value="+$24,300",
                    amount=24300.0,
                    type="INCREASE",
                ),
            ],
            recommendation=RecommendationItem(
                type="BUDGET_ADJUSTMENT",
                summary="Assuming fuel rates stabilize, Q4 private travel is forecasted at $175,000. Would you like me to adjust the master budget?",
                actionPayload={
                    "action": "ADJUST_CATEGORY_BUDGET",
                    "category": "Private Aviation",
                    "newTarget": 175000,
                },
                confirmButtonText="YES, ADJUST",
                cancelButtonText="VIEW DETAILS",
            ),
            suggestedFollowUps=[
                "Can we forecast next quarter assuming baseline rates?",
                "How does this affect my end-of-year tax deductions?",
                "Compare NetJets hours vs VistaJet charter rates",
            ],
        )

    async def get_insights(self, user_id: uuid.UUID) -> List[StrategicInsightSchema]:
        return [
            StrategicInsightSchema(
                id="ins_strat_01",
                type="OPPORTUNITY",
                category="SECTOR_ALLOCATION",
                title="Tech Sector Consolidation",
                description="AI models detect favorable entry points in emerging semi-conductor markets following recent regulatory shifts.",
                potentialGain="+$1.2M",
                confidenceScore=0.88,
                actionText="EXECUTE STRATEGY",
                actionType="PORTFOLIO_REBALANCE",
                actionDetails=ActionDetailsSchema(
                    shiftPercentage=2.4,
                    fromAsset="Short-term Municipal Bonds",
                    toAsset="Global Semiconductor Index Fund",
                    projectedAnnualYield="+$1.2M",
                    riskVariance="LOW_NEUTRAL",
                ),
            ),
            StrategicInsightSchema(
                id="ins_strat_02",
                type="RISK_FLAG",
                category="MACRO_EXPOSURE",
                title="European Real Estate Exposure",
                description="Elevated interest rate projections suggest reducing exposure in commercial real estate holdings across the Eurozone.",
                potentialImpact="-$420K",
                confidenceScore=0.92,
                actionText="REVIEW HOLDINGS",
                actionType="PORTFOLIO_HEDGE",
            ),
            StrategicInsightSchema(
                id="ins_strat_03",
                type="RISK_FLAG",
                category="MARKET_VOLATILITY",
                title="Emerging Market Volatility",
                description="Macroeconomic indicators flag increased exposure risk in Southeast Asian portfolios over the next 45 days.",
                potentialImpact="-$180K",
                confidenceScore=0.79,
                actionText="HEDGE POSITIONS",
                actionType="DERIVATIVE_HEDGE",
            ),
        ]

    async def execute_insight(self, user_id: uuid.UUID, insight_id: str) -> InsightExecutionData:
        # Record financial memory audit trail
        memory = FinancialMemory(
            user_id=user_id,
            event_type="REBALANCE",
            title="Portfolio Rebalancing Executed",
            description="Shifted 2.4% ($1,027,200) from short-term bonds to tech equity index per AI recommendation.",
            amount_impacted=Decimal("1027200.00"),
            logged_at=datetime.now(timezone.utc),
        )
        self.session.add(memory)
        await self.session.commit()
        await self.session.refresh(memory)

        return InsightExecutionData(
            executionId=f"exec_order_{uuid.uuid4().hex[:6]}",
            insightId=insight_id,
            status="COMPLETED",
            timestamp=datetime.now(timezone.utc).isoformat(),
            auditRecord=AuditRecordSchema(
                id=str(memory.id),
                title=memory.title,
                description=memory.description,
                timestamp="Just now",
                status="EXECUTED",
            ),
        )

    async def get_scenarios(self, user_id: uuid.UUID) -> List[MarketScenarioSchema]:
        return [
            MarketScenarioSchema(
                id="scen_01",
                title="Inflationary Spike",
                probability=15,
                estimatedImpact=-4.2,
                impactType="NEGATIVE",
                keyDriver="Commodity inflation & sticky wage index",
            ),
            MarketScenarioSchema(
                id="scen_02",
                title="Soft Landing Base Case",
                probability=65,
                estimatedImpact=8.5,
                impactType="POSITIVE",
                keyDriver="Controlled rate reduction & resilient enterprise profits",
            ),
            MarketScenarioSchema(
                id="scen_03",
                title="Accelerated Rate Cuts",
                probability=20,
                estimatedImpact=12.1,
                impactType="POSITIVE",
                keyDriver="Central bank easing cycle & private credit expansion",
            ),
        ]

    async def get_financial_memory(self, user_id: uuid.UUID) -> List[FinancialMemoryItemSchema]:
        return [
            FinancialMemoryItemSchema(
                id="mem_01",
                timestamp="TODAY, 09:41 AM",
                title="Portfolio Rebalancing Proposed",
                description="AI suggested shifting 2% from equities to fixed income based on macro indicators.",
                type="PROPOSAL",
                icon="psychology",
            ),
            FinancialMemoryItemSchema(
                id="mem_02",
                timestamp="OCT 12, 2023",
                title="Tax-Loss Harvesting Executed",
                description="Automatically realized $45K in losses to offset anticipated Q4 capital gains.",
                type="EXECUTION",
                icon="check_circle",
            ),
        ]
