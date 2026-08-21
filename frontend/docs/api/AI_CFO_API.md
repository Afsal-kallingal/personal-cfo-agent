# KRATOS AI CFO & Strategic Intelligence API

## Endpoints

### 1. `POST /api/v1/ai/chat`
Conversational endpoint for the executive AI CFO. Accepts conversational input or structured intent tokens, returning contextual financial analysis, breakdown data bento structures, and actionable recommendations.

#### Request Body
```json
{
  "message": "Why did my private travel spending increase by 24% this quarter?",
  "sessionId": "ses_chat_9912",
  "context": {
    "includePortfolioContext": true,
    "selectedTimeframe": "Q3_2026"
  }
}
```

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": "msg_resp_8812",
    "role": "ASSISTANT",
    "headline": "KRATOS ANALYSIS",
    "text": "The 24% increase in private travel (+$42,500) is primarily attributed to higher fuel surcharges on the NetJets fractional ownership and an unbudgeted repositioning flight from Teterboro to Aspen on Oct 14th.",
    "breakdownData": [
      {
        "label": "FUEL SURCHARGES",
        "value": "+$18,200",
        "amount": 18200,
        "type": "INCREASE"
      },
      {
        "label": "REPOSITIONING",
        "value": "+$24,300",
        "amount": 24300,
        "type": "INCREASE"
      }
    ],
    "recommendation": {
      "type": "BUDGET_ADJUSTMENT",
      "summary": "Assuming fuel rates stabilize, Q4 private travel is forecasted at $175,000. Would you like me to adjust the master budget?",
      "actionPayload": {
        "action": "ADJUST_CATEGORY_BUDGET",
        "category": "Private Aviation",
        "newTarget": 175000
      },
      "confirmButtonText": "YES, ADJUST",
      "cancelButtonText": "VIEW DETAILS"
    },
    "suggestedFollowUps": [
      "Can we forecast next quarter assuming baseline rates?",
      "How does this affect my end-of-year tax deductions?",
      "Compare NetJets hours vs VistaJet charter rates"
    ]
  }
}
```

---

### 2. `GET /api/v1/ai/insights`
Retrieves prioritized strategic opportunity and risk cards detected by autonomous market engines.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": "ins_strat_01",
      "type": "OPPORTUNITY",
      "category": "SECTOR_ALLOCATION",
      "title": "Tech Sector Consolidation",
      "description": "AI models detect favorable entry points in emerging semi-conductor markets following recent regulatory shifts.",
      "potentialGain": "+$1.2M",
      "confidenceScore": 0.88,
      "actionText": "EXECUTE STRATEGY",
      "actionType": "PORTFOLIO_REBALANCE",
      "actionDetails": {
        "shiftPercentage": 2.4,
        "fromAsset": "Short-term Municipal Bonds",
        "toAsset": "Global Semiconductor Index Fund",
        "projectedAnnualYield": "+$1.2M",
        "riskVariance": "LOW_NEUTRAL"
      }
    },
    {
      "id": "ins_strat_02",
      "type": "RISK_FLAG",
      "category": "MACRO_EXPOSURE",
      "title": "European Real Estate Exposure",
      "description": "Elevated interest rate projections suggest reducing exposure in commercial real estate holdings across the Eurozone.",
      "potentialImpact": "-$420K",
      "confidenceScore": 0.92,
      "actionText": "REVIEW HOLDINGS",
      "actionType": "PORTFOLIO_HEDGE"
    },
    {
      "id": "ins_strat_03",
      "type": "RISK_FLAG",
      "category": "MARKET_VOLATILITY",
      "title": "Emerging Market Volatility",
      "description": "Macroeconomic indicators flag increased exposure risk in Southeast Asian portfolios over the next 45 days.",
      "potentialImpact": "-$180K",
      "confidenceScore": 0.79,
      "actionText": "HEDGE POSITIONS",
      "actionType": "DERIVATIVE_HEDGE"
    }
  ]
}
```

---

### 3. `POST /api/v1/ai/insights/:id/execute`
Executes an algorithmic strategy or portfolio rebalancing approved by the Executive.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "executionId": "exec_order_88301",
    "insightId": "ins_strat_01",
    "status": "COMPLETED",
    "timestamp": "2026-08-21T07:13:54.000Z",
    "auditRecord": {
      "id": "mem_audit_4401",
      "title": "Portfolio Rebalancing Executed",
      "description": "Shifted 2.4% ($1,027,200) from short-term bonds to tech equity index per AI recommendation.",
      "timestamp": "Just now",
      "status": "EXECUTED"
    }
  }
}
```

---

### 4. `GET /api/v1/ai/scenarios`
Simulates macro market scenario outcomes and returns probabilistic returns.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": "scen_01",
      "title": "Inflationary Spike",
      "probability": 15,
      "estimatedImpact": -4.2,
      "impactType": "NEGATIVE",
      "keyDriver": "Commodity inflation & sticky wage index"
    },
    {
      "id": "scen_02",
      "title": "Soft Landing Base Case",
      "probability": 65,
      "estimatedImpact": 8.5,
      "impactType": "POSITIVE",
      "keyDriver": "Controlled rate reduction & resilient enterprise profits"
    },
    {
      "id": "scen_03",
      "title": "Accelerated Rate Cuts",
      "probability": 20,
      "estimatedImpact": 12.1,
      "impactType": "POSITIVE",
      "keyDriver": "Central bank easing cycle & private credit expansion"
    }
  ]
}
```

---

### 5. `GET /api/v1/ai/memory`
Retrieves chronological timeline of autonomous financial operations, suggestions, and tax executions.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": "mem_01",
      "timestamp": "TODAY, 09:41 AM",
      "title": "Portfolio Rebalancing Proposed",
      "description": "AI suggested shifting 2% from equities to fixed income based on macro indicators.",
      "type": "PROPOSAL",
      "icon": "psychology"
    },
    {
      "id": "mem_02",
      "timestamp": "OCT 12, 2023",
      "title": "Tax-Loss Harvesting Executed",
      "description": "Automatically realized $45K in losses to offset anticipated Q4 capital gains.",
      "type": "EXECUTION",
      "icon": "check_circle"
    }
  ]
}
```
