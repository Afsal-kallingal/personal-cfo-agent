from typing import List
from pydantic import BaseModel, ConfigDict


class ConfidenceInterval95(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    p10_bearish: float
    p50_expected: float
    p90_bullish: float


class WealthForecastQuarterSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    quarter: str
    projectedAUM: float
    changePct: float
    netGain: float


class WealthForecastResponseData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    horizon: str = "24_MONTHS"
    projectedTotalGainPct: float
    baselineEndingAUM: float
    confidenceInterval95: ConfidenceInterval95
    quarters: List[WealthForecastQuarterSchema]
