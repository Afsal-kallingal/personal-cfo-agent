# KRATOS Money & Transactions API Specification

## Endpoints

### 1. `GET /api/v1/transactions`
Retrieves a paginated, filterable list of financial transactions, block trades, capital calls, dividends, and estate expenses.

#### Query Parameters
| Parameter | Type | Required | Default | Description |
|---|---|---|---|---|
| `page` | integer | No | `1` | Page number |
| `limit` | integer | No | `20` | Items per page |
| `category` | string | No | `ALL` | Category filter (`INCOME`, `EXPENSE`, `INVESTMENT`, `CAPITAL_CALL`, `DIVIDEND`) |
| `search` | string | No | - | Query search across descriptions and counterparties |
| `status` | string | No | `ALL` | Status filter (`COMPLETED`, `PENDING`, `SCHEDULED`) |

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": "tx_01",
      "title": "Dividend Received: Apple Inc.",
      "category": "DIVIDEND",
      "account": "Morgan Stanley Institutional",
      "timestamp": "Today, 09:41 AM",
      "rawDate": "2026-08-21T09:41:00Z",
      "amount": 42500.00,
      "currency": "USD",
      "type": "INFLOW",
      "status": "COMPLETED",
      "icon": "payments"
    },
    {
      "id": "tx_02",
      "title": "Property Acquisition: Alpine Estate",
      "category": "REAL_ESTATE",
      "account": "UBS Sovereign Escrow",
      "timestamp": "Yesterday, 14:30 PM",
      "rawDate": "2026-08-20T14:30:00Z",
      "amount": -2400000.00,
      "currency": "USD",
      "type": "OUTFLOW",
      "status": "COMPLETED",
      "icon": "real_estate_agent"
    },
    {
      "id": "tx_03",
      "title": "Portfolio Rebalance Executed",
      "category": "INVESTMENT",
      "account": "Kratos Wealth Core",
      "timestamp": "Oct 24, 11:05 AM",
      "rawDate": "2026-10-24T11:05:00Z",
      "amount": 0.00,
      "currency": "USD",
      "type": "NEUTRAL",
      "status": "COMPLETED",
      "icon": "swap_horiz"
    },
    {
      "id": "tx_04",
      "title": "Capital Call: Venture Fund IV",
      "category": "CAPITAL_CALL",
      "account": "Sequoia Capital Prime",
      "timestamp": "Oct 22, 08:00 AM",
      "rawDate": "2026-10-22T08:00:00Z",
      "amount": -150000.00,
      "currency": "USD",
      "type": "OUTFLOW",
      "status": "COMPLETED",
      "icon": "call_received"
    },
    {
      "id": "tx_05",
      "title": "Block Trade: Tech Equities",
      "category": "INVESTMENT",
      "account": "Goldman Sachs Prime",
      "timestamp": "Oct 20, 15:45 PM",
      "rawDate": "2026-10-20T15:45:00Z",
      "amount": 890000.00,
      "currency": "USD",
      "type": "INFLOW",
      "status": "COMPLETED",
      "icon": "trending_up"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalRecords": 48,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

### 2. `POST /api/v1/transactions`
Creates a new financial ledger entry, adjusting relevant cash/asset accounts and updating executive KPI aggregates.

#### Request Body
```json
{
  "title": "Private Jet Charter - Aspen Q4",
  "category": "TRANSPORT",
  "account": "Chase Private Client",
  "amount": -38500.00,
  "currency": "USD",
  "type": "OUTFLOW",
  "date": "2026-08-21T07:13:54Z",
  "notes": "NetJets fractional surcharge adjustment",
  "tags": ["travel", "aviation", "executive"]
}
```

#### Response (`201 Created`)
```json
{
  "success": true,
  "statusCode": 201,
  "data": {
    "id": "tx_new_9921",
    "title": "Private Jet Charter - Aspen Q4",
    "amount": -38500.00,
    "status": "COMPLETED",
    "createdAt": "2026-08-21T07:13:54.000Z",
    "affectedBalances": {
      "cashPosition": 5161500.00,
      "monthlyBurn": 123500.00
    }
  }
}
```
