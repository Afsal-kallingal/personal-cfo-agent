from typing import List, Optional
from pydantic import BaseModel, ConfigDict


class WealthHoldingSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    ticker: str
    name: str
    shares: Optional[float] = None
    price: Optional[float] = None
    value: float
    gainPct: float


class AssetClassHoldingSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    name: str
    valuation: float
    allocationPct: float
    yieldRatePct: float
    riskRating: str
    holdings: List[WealthHoldingSchema]


class HoldingsResponseData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    totalPortfolioAUM: float
    unrealizedGainYTD: float
    unrealizedGainPct: float
    assetClasses: List[AssetClassHoldingSchema]
