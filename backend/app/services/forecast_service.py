import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.forecast import ConfidenceInterval95, WealthForecastQuarterSchema, WealthForecastResponseData


class ForecastService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_wealth_forecast(self, user_id: uuid.UUID) -> WealthForecastResponseData:
        return WealthForecastResponseData(
            horizon="24_MONTHS",
            projectedTotalGainPct=14.2,
            baselineEndingAUM=48877600.00,
            confidenceInterval95=ConfidenceInterval95(
                p10_bearish=44500000.00,
                p50_expected=48877600.00,
                p90_bullish=53200000.00,
            ),
            quarters=[
                WealthForecastQuarterSchema(quarter="Q1 2027", projectedAUM=44100000, changePct=3.0, netGain=1300000),
                WealthForecastQuarterSchema(quarter="Q2 2027", projectedAUM=45600000, changePct=6.5, netGain=2800000),
                WealthForecastQuarterSchema(quarter="Q3 2027", projectedAUM=47200000, changePct=10.3, netGain=4400000),
                WealthForecastQuarterSchema(quarter="Q4 2027", projectedAUM=48877600, changePct=14.2, netGain=6077600),
            ],
        )
