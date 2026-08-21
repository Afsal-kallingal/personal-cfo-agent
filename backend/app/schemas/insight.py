from typing import Optional
from pydantic import BaseModel, ConfigDict


class ActionDetailsSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    shiftPercentage: Optional[float] = None
    fromAsset: Optional[str] = None
    toAsset: Optional[str] = None
    projectedAnnualYield: Optional[str] = None
    riskVariance: Optional[str] = None


class StrategicInsightSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    type: str  # OPPORTUNITY, RISK_FLAG, TAX_OPTIMIZATION
    category: str
    title: str
    description: str
    potentialGain: Optional[str] = None
    potentialImpact: Optional[str] = None
    confidenceScore: float
    actionText: str
    actionType: str
    actionDetails: Optional[ActionDetailsSchema] = None


class AuditRecordSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    id: str
    title: str
    description: str
    timestamp: str
    status: str = "EXECUTED"


class InsightExecutionData(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    executionId: str
    insightId: str
    status: str = "COMPLETED"
    timestamp: str
    auditRecord: AuditRecordSchema
