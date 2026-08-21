# KRATOS PostgreSQL Relational Database Schema Specification

## 1. Entity-Relationship Model Overview
The KRATOS database architecture follows strict relational normalization with composite indexing on tenant/user IDs and timestamps to ensure sub-millisecond query performance for financial dashboards and audit queries.

```
+---------------+        +------------------+        +-------------------+
|     users     | 1----* |  user_accounts   | 1----* |   transactions    |
+---------------+        +------------------+        +-------------------+
        |                         |
        | 1                       | 1
        |                         |
        v *                       v *
+---------------+        +------------------+        +-------------------+
|  ai_insights  |        | portfolio_assets |        | financial_memory  |
+---------------+        +------------------+        +-------------------+
        |                                                      ^
        +------------------------------------------------------+ (Audit link)
```

---

## 2. PostgreSQL DDL Specification

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enumeration Types
CREATE TYPE user_role AS ENUM ('EXECUTIVE_CFO', 'FAMILY_OFFICE_ADMIN', 'AUDITOR_READONLY');
CREATE TYPE transaction_type AS ENUM ('INFLOW', 'OUTFLOW', 'NEUTRAL');
CREATE TYPE transaction_status AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'CANCELLED');
CREATE TYPE asset_class_type AS ENUM ('EQUITIES', 'REAL_ESTATE', 'CASH', 'PRIVATE_EQUITY', 'FIXED_INCOME', 'COMMODITIES');
CREATE TYPE insight_type AS ENUM ('OPPORTUNITY', 'RISK_FLAG', 'TAX_OPTIMIZATION');
CREATE TYPE insight_status AS ENUM ('DETECTED', 'REVIEWED', 'EXECUTED', 'DISMISSED');

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    passcode_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    title VARCHAR(100) DEFAULT 'Chief Financial Officer',
    role user_role DEFAULT 'EXECUTIVE_CFO',
    avatar_url TEXT,
    preferred_currency VARCHAR(3) DEFAULT 'USD',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Accounts Table (Bank, Brokerage, Escrow, Custodian)
CREATE TABLE user_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    institution_name VARCHAR(255) NOT NULL,
    account_number_mask VARCHAR(20) NOT NULL,
    account_type VARCHAR(50) NOT NULL, -- Checking, Brokerage, Escrow, Treasury
    current_balance NUMERIC(18, 2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'USD',
    is_liquid BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Financial Transactions Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    account_id UUID REFERENCES user_accounts(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- DIVIDEND, REAL_ESTATE, INVESTMENT, CAPITAL_CALL, TRANSPORT, HOUSING, DINING
    amount NUMERIC(18, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    type transaction_type NOT NULL,
    status transaction_status DEFAULT 'COMPLETED',
    transaction_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    tags TEXT[],
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Portfolio Holdings & Assets Table
CREATE TABLE portfolio_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    asset_class asset_class_type NOT NULL,
    ticker VARCHAR(50),
    asset_name VARCHAR(255) NOT NULL,
    quantity NUMERIC(18, 4) DEFAULT 1,
    unit_purchase_price NUMERIC(18, 2),
    current_unit_price NUMERIC(18, 2),
    total_valuation NUMERIC(18, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    unrealized_gain_pct NUMERIC(6, 2),
    risk_level VARCHAR(50) DEFAULT 'MODERATE',
    last_priced_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Strategic AI Insights & Recommendations
CREATE TABLE ai_insights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type insight_type NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    potential_impact_amount NUMERIC(18, 2),
    confidence_score NUMERIC(4, 2) DEFAULT 0.85,
    action_text VARCHAR(100) DEFAULT 'EXECUTE STRATEGY',
    action_type VARCHAR(100),
    status insight_status DEFAULT 'DETECTED',
    action_payload JSONB,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    executed_at TIMESTAMPTZ
);

-- Financial Memory & Audit Trail Log
CREATE TABLE financial_memory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    insight_id UUID REFERENCES ai_insights(id) ON DELETE SET NULL,
    event_type VARCHAR(100) NOT NULL, -- REBALANCE, TAX_HARVEST, BUDGET_ADJUSTMENT, PROPOSAL
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    amount_impacted NUMERIC(18, 2),
    metadata JSONB,
    logged_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Strategic Goals & Targets
CREATE TABLE wealth_goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    target_amount NUMERIC(18, 2) NOT NULL,
    current_amount NUMERIC(18, 2) NOT NULL DEFAULT 0.00,
    deadline_date DATE,
    status VARCHAR(50) DEFAULT 'ON_TRACK',
    color_hex VARCHAR(20) DEFAULT '#d4af37',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Upcoming Commitments & Capital Calls
CREATE TABLE upcoming_commitments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    entity_name VARCHAR(255) NOT NULL,
    amount NUMERIC(18, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    due_date DATE NOT NULL,
    is_urgent BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'SCHEDULED',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for Fast Executive Retrieval
CREATE INDEX idx_transactions_user_date ON transactions(user_id, transaction_date DESC);
CREATE INDEX idx_transactions_category ON transactions(user_id, category);
CREATE INDEX idx_assets_user_class ON portfolio_assets(user_id, asset_class);
CREATE INDEX idx_memory_user_time ON financial_memory(user_id, logged_at DESC);
CREATE INDEX idx_commitments_user_due ON upcoming_commitments(user_id, due_date ASC);
```
