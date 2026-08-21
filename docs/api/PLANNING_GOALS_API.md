# KRATOS Planning, Goals & Commitments API Specification

## Endpoints

### 1. `GET /api/v1/planning/goals`
Retrieves strategic wealth goals, funding progress, and target completion dates.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": "goal_01",
      "name": "Liquid Target Q4",
      "category": "LIQUIDITY_BUFFER",
      "targetAmount": 5000000.00,
      "currentAmount": 4100000.00,
      "progressPct": 82.0,
      "deadline": "2026-12-31",
      "status": "ON_TRACK",
      "color": "#d4af37"
    },
    {
      "id": "goal_02",
      "name": "Private Equity Vintage 2023",
      "category": "ALTERNATIVE_ASSETS",
      "targetAmount": 10000000.00,
      "currentAmount": 4500000.00,
      "progressPct": 45.0,
      "status": "DEPLOYING",
      "subtitle": "Deployed 45% of 2023 Vintage",
      "color": "#1565c0"
    },
    {
      "id": "goal_03",
      "name": "Emergency Sovereign Fund",
      "category": "SECURITY_RESERVE",
      "targetAmount": 2000000.00,
      "currentAmount": 1600000.00,
      "progressPct": 80.0,
      "deadline": "2026-11-30",
      "status": "HEALTHY",
      "color": "#2e7d32"
    },
    {
      "id": "goal_04",
      "name": "Vacation Villa Acquisition",
      "category": "REAL_ESTATE",
      "targetAmount": 8500000.00,
      "currentAmount": 2975000.00,
      "progressPct": 35.0,
      "deadline": "2027-06-30",
      "status": "ACTIVE_SAVINGS",
      "color": "#d4af37"
    }
  ]
}
```

---

### 2. `GET /api/v1/planning/commitments`
Retrieves scheduled capital calls, estate tax payments, private fund subscriptions, and loan amortizations.

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": "com_01",
      "title": "Capital Call - Fund IV",
      "entity": "Sequoia Global Growth",
      "amount": 250000.00,
      "currency": "USD",
      "dueDate": "2026-10-28",
      "dueLabel": "Due Oct 28",
      "isUrgent": true,
      "status": "PENDING_EXECUTION",
      "accountOrigin": "Treasury Liquid Reserve"
    },
    {
      "id": "com_02",
      "title": "Estate Tax Est. (Q4)",
      "entity": "Internal Revenue Service",
      "amount": 85400.00,
      "currency": "USD",
      "dueDate": "2026-11-15",
      "dueLabel": "Due Nov 15",
      "isUrgent": false,
      "status": "SCHEDULED",
      "accountOrigin": "Operating Reserve"
    },
    {
      "id": "com_03",
      "title": "Auto Loan Amortization",
      "entity": "Porsche Financial Services",
      "amount": 15000.00,
      "currency": "INR",
      "dueDate": "2026-08-23",
      "dueLabel": "Aug 23",
      "isUrgent": false,
      "status": "SCHEDULED",
      "accountOrigin": "Personal Checking"
    },
    {
      "id": "com_04",
      "title": "Mortgage - Primary Residence",
      "entity": "JPMorgan Chase Private Bank",
      "amount": 45000.00,
      "currency": "INR",
      "dueDate": "2026-08-25",
      "dueLabel": "Aug 25",
      "isUrgent": false,
      "status": "SCHEDULED",
      "accountOrigin": "Personal Checking"
    }
  ]
}
```
