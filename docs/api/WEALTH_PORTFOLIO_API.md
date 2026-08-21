# KRATOS Wealth & Portfolio Management API Specification

## Endpoints

### 1. `GET /api/v1/wealth/holdings`
Retrieves institutional asset breakdown, valuation weights, unrealized P&L, and liquidity classification.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "totalPortfolioAUM": 42800000.00,
    "unrealizedGainYTD": 1027200.00,
    "unrealizedGainPct": 2.4,
    "assetClasses": [
      {
        "id": "ac_equities",
        "name": "Public & Tech Equities",
        "valuation": 27820000.00,
        "allocationPct": 65.0,
        "yieldRatePct": 4.8,
        "riskRating": "MODERATE",
        "holdings": [
          { "ticker": "AAPL", "name": "Apple Inc.", "shares": 45000, "price": 228.50, "value": 10282500, "gainPct": 18.2 },
          { "ticker": "NVDA", "name": "NVIDIA Corp.", "shares": 38000, "price": 142.20, "value": 5403600, "gainPct": 44.6 },
          { "ticker": "MSFT", "name": "Microsoft Corp.", "shares": 22000, "price": 445.10, "value": 9792200, "gainPct": 12.8 },
          { "ticker": "AMZN", "name": "Amazon.com Inc.", "shares": 12000, "price": 195.10, "value": 2341200, "gainPct": 8.4 }
        ]
      },
      {
        "id": "ac_real_estate",
        "name": "Prime Real Estate Holdings",
        "valuation": 10700000.00,
        "allocationPct": 25.0,
        "yieldRatePct": 6.2,
        "riskRating": "LOW_CONSERVATIVE",
        "holdings": [
          { "ticker": "PROP-ALPINE", "name": "Alpine Luxury Chalet, St. Moritz", "value": 6200000, "gainPct": 9.4 },
          { "ticker": "PROP-MAYFAIR", "name": "Mayfair Commercial Residency, London", "value": 4500000, "gainPct": 7.1 }
        ]
      },
      {
        "id": "ac_cash",
        "name": "Treasuries & Sovereign Liquidity",
        "valuation": 4280000.00,
        "allocationPct": 10.0,
        "yieldRatePct": 5.1,
        "riskRating": "RISK_FREE",
        "holdings": [
          { "ticker": "US-T-4W", "name": "US Treasury 4-Week Bills", "value": 3000000, "gainPct": 5.2 },
          { "ticker": "SWISS-CHF", "name": "Swiss Franc Cash Liquidity Reserve", "value": 1280000, "gainPct": 1.8 }
        ]
      }
    ]
  }
}
```

---

### 2. `GET /api/v1/wealth/forecast`
Fetches the 24-Month Predictive Wealth Projection calculated using Monte Carlo stochastic interest models.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "horizon": "24_MONTHS",
    "projectedTotalGainPct": 14.2,
    "baselineEndingAUM": 48877600.00,
    "confidenceInterval95": {
      "p10_bearish": 44500000.00,
      "p50_expected": 48877600.00,
      "p90_bullish": 53200000.00
    },
    "quarters": [
      { "quarter": "Q1 2027", "projectedAUM": 44100000, "changePct": 3.0, "netGain": 1300000 },
      { "quarter": "Q2 2027", "projectedAUM": 45600000, "changePct": 6.5, "netGain": 2800000 },
      { "quarter": "Q3 2027", "projectedAUM": 47200000, "changePct": 10.3, "netGain": 4400000 },
      { "quarter": "Q4 2027", "projectedAUM": 48877600, "changePct": 14.2, "netGain": 6077600 }
    ]
  }
}
```
