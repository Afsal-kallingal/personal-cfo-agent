# KRATOS Personal CFO — API Architecture & Specification Overview

## 1. System Philosophy & Objectives
The **KRATOS Personal CFO** platform provides an executive-grade financial operating system for high-net-worth individuals (HNWI), family offices, and C-level executives. The system delivers:
- Real-time asset aggregation and net worth calculation.
- High-precision cash flow tracking and liquidity analysis.
- AI-driven predictive wealth forecasting (24-month horizon).
- Strategic foresight, tax optimization algorithms, and automated portfolio execution.
- Conversational financial intelligence powered by dedicated LLM agents and financial reasoning models.

---

## 2. API Design Principles
1. **RESTful Architecture with OpenAPI 3.1 Compliance**: Predictable resource-oriented URLs, standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`, `PATCH`).
2. **Strict Spec-Driven Contracts**: Frontend and backend interact exclusively through typed DTOs and standardized envelopes.
3. **High-Precision Financial Floating-Point Safety**: All monetary values are represented as precise numerical amounts along with explicit ISO 4217 currency codes (e.g. `USD`, `INR`, `EUR`, `GBP`).
4. **Idempotency**: All mutation endpoints (e.g., `POST /api/v1/transactions`, `POST /api/v1/ai/insights/:id/execute`) accept an optional `Idempotency-Key` header.
5. **Auditing & Financial Memory**: Every automated execution, rebalancing, or manual transaction creates an immutable event in the Financial Memory audit log.

---

## 3. Base URL & Versioning
- **Production Base URL**: `https://api.kratos.finance/v1`
- **Development Base URL**: `https://dev-api.kratos.finance/v1`
- **Mock / Local Base URL**: `/api/v1`

---

## 4. Standard Request & Response Envelopes

### 4.1 Success Response (`200 OK`, `201 Created`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": { ... },
  "metadata": {
    "timestamp": "2026-08-21T07:13:54.000Z",
    "requestId": "req_88f92a40b1",
    "currency": "USD",
    "version": "1.0.0"
  }
}
```

### 4.2 Paginated Response
```json
{
  "success": true,
  "statusCode": 200,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalRecords": 142,
    "totalPages": 8,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "metadata": {
    "timestamp": "2026-08-21T07:13:54.000Z",
    "requestId": "req_88f92a40b2"
  }
}
```

### 4.3 Error Response (`4xx`, `5xx`)
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "INVALID_TRANSACTION_AMOUNT",
    "message": "The transaction amount must be greater than zero.",
    "details": [
      {
        "field": "amount",
        "issue": "Amount must be a positive decimal."
      }
    ]
  },
  "metadata": {
    "timestamp": "2026-08-21T07:13:54.000Z",
    "requestId": "req_err_9120"
  }
}
```

---

## 5. Global Error Code Catalog

| HTTP Status | Error Code | Description |
|---|---|---|
| `401 Unauthorized` | `AUTH_TOKEN_EXPIRED` | JWT access token has expired. |
| `401 Unauthorized` | `AUTH_INVALID_CREDENTIALS` | Identifier or passcode mismatch. |
| `403 Forbidden` | `AUTH_INSUFFICIENT_ROLE` | User does not have Executive/Admin privileges. |
| `404 Not Found` | `RESOURCE_NOT_FOUND` | Target entity does not exist. |
| `409 Conflict` | `IDEMPOTENCY_CONFLICT` | A request with this key is already executing. |
| `422 Unprocessable` | `VALIDATION_FAILED` | Payload schema validation error. |
| `429 Too Many Req` | `RATE_LIMIT_EXCEEDED` | Exceeded tier limit (120 req/min for Executive). |
| `500 Internal Error` | `AI_ORCHESTRATION_FAULT` | Strategic engine or LLM reasoning timeout. |

---

## 6. Security & Authentication Model
- **Access Tokens**: Short-lived JWT (15 minutes lifespan) passed in the `Authorization: Bearer <token>` header.
- **Refresh Tokens**: Long-lived secure HttpOnly cookies (30 days lifespan) with rotation.
- **Role-Based Access Control (RBAC)**:
  - `EXECUTIVE_CFO`: Full access to company & personal portfolios, strategy execution, and reports.
  - `FAMILY_OFFICE_ADMIN`: Configuration, user management, and read/write access.
  - `AUDITOR_READONLY`: Read-only access to ledger and financial memory.

---

## 7. Specification Index
- [Authentication API](./AUTH_API.md)
- [Dashboard & Executive Command Center API](./DASHBOARD_API.md)
- [AI CFO & Strategic Intelligence API](./AI_CFO_API.md)
- [Money & Transactions API](./TRANSACTIONS_API.md)
- [Wealth & Portfolio Management API](./WEALTH_PORTFOLIO_API.md)
- [Planning & Commitments API](./PLANNING_GOALS_API.md)
- [Relational Database Schema (PostgreSQL)](./DATABASE_SCHEMA.md)
