# KRATOS Dashboard & Executive Command Center API

## Endpoints

### 1. `GET /api/v1/dashboard/summary`
Returns the complete executive snapshot including core KPIs, liquidity position, revenue, burn rate, and top alerts.

#### Query Parameters
| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `currency` | string | No | `USD` | Preferred ISO currency code (`USD`, `INR`, `EUR`, `GBP`) |
| `period` | string | No | `MTD` | Reporting timeframe (`MTD`, `QTD`, `YTD`, `ALL`) |

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "kpis": {
      "totalAssets": {
        "value": 42800000.00,
        "formatted": "$42.8M",
        "changePct": 2.4,
        "periodLabel": "+2.4% YTD",
        "status": "GROWTH"
      },
      "cashPosition": {
        "value": 5200000.00,
        "formatted": "$5.2M",
        "status": "OPTIMAL",
        "subtitle": "Highly Liquid"
      },
      "monthlyRevenue": {
        "value": 1200000.00,
        "formatted": "$1.2M",
        "changePct": 4.5,
        "periodLabel": "+4.5% vs Q2",
        "status": "GROWTH"
      },
      "netProfit": {
        "value": 850000.00,
        "formatted": "+$850k",
        "marginPct": 18.4,
        "periodLabel": "+0.8% Target",
        "status": "GROWTH"
      },
      "netWorth": {
        "value": 12400000.00,
        "formatted": "$12.4M",
        "changePct": 2.4,
        "periodLabel": "+2.4% (30d)",
        "status": "GROWTH"
      },
      "monthlyBurn": {
        "value": 85000.00,
        "formatted": "$85K",
        "status": "ELEVATED",
        "subtitle": "Elevated spending"
      },
      "savingsRate": {
        "value": 52.0,
        "formatted": "52%",
        "status": "HEALTHY"
      },
      "outstandingDebt": {
        "value": 500000.00,
        "formatted": "$500K",
        "status": "CONTROLLED"
      }
    },
    "assetAllocation": {
      "totalValuation": 8200000.00,
      "formattedTotal": "$8.2M",
      "categories": [
        { "id": "cat_equities", "name": "Equities", "percentage": 65, "amount": 5330000.00, "color": "#d4af37" },
        { "id": "cat_real_estate", "name": "Real Estate", "percentage": 25, "amount": 2050000.00, "color": "#2e7d32" },
        { "id": "cat_cash", "name": "Cash & Liquidity", "percentage": 10, "amount": 820000.00, "color": "#a9c7ff" }
      ]
    },
    "topSpendingCategories": [
      { "id": "sp_housing", "category": "Housing & Real Estate", "amount": 22000.00, "percentage": 45, "color": "#d4af37" },
      { "id": "sp_transport", "category": "Transport & Aviation", "amount": 12000.00, "percentage": 25, "color": "#a9c7ff" },
      { "id": "sp_dining", "category": "Dining & Hospitality", "amount": 8000.00, "percentage": 15, "color": "#86e1a5" }
    ],
    "highlightedAiInsight": {
      "id": "ins_tax_opt_01",
      "type": "OPPORTUNITY",
      "title": "Tax Optimization Opportunity Detected",
      "content": "Based on your recent capital gains realization, shifting $150k to your donor-advised fund before Q4 close could reduce your estimated tax liability by 8%.",
      "actionLabel": "Review Strategy",
      "priority": "HIGH"
    }
  },
  "metadata": {
    "timestamp": "2026-08-21T07:13:54.000Z",
    "currency": "USD"
  }
}
```

---

### 2. `GET /api/v1/dashboard/cashflow`
Retrieves monthly time-series for Cash Flow (Income vs Expenses).

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "period": "6M",
    "series": [
      { "month": "May", "income": 180000, "expense": 95000, "net": 85000 },
      { "month": "Jun", "income": 210000, "expense": 140000, "net": 70000 },
      { "month": "Jul", "income": 240000, "expense": 88000, "net": 152000 },
      { "month": "Aug", "income": 195000, "expense": 92000, "net": 103000 },
      { "month": "Sep", "income": 220000, "expense": 130000, "net": 90000 },
      { "month": "Oct", "income": 285000, "expense": 85000, "net": 200000 }
    ]
  }
}
```

---

### 3. `GET /api/v1/dashboard/net-worth-trend`
Retrieves historical valuation curve data points for charting.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "timeframe": "1Y",
    "points": [
      { "date": "2025-10", "netWorth": 10800000 },
      { "date": "2025-12", "netWorth": 11100000 },
      { "date": "2026-02", "netWorth": 11450000 },
      { "date": "2026-04", "netWorth": 11800000 },
      { "date": "2026-06", "netWorth": 12100000 },
      { "date": "2026-08", "netWorth": 12400000 }
    ]
  }
}
```
