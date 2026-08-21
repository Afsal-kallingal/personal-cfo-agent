"""0001_initial_schema

Revision ID: 0001_initial_schema
Revises: 
Create Date: 2026-08-21 23:30:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = '0001_initial_schema'
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 1. Users table
    op.create_table(
        'users',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('email', sa.String(255), nullable=False, unique=True),
        sa.Column('passcode_hash', sa.String(255), nullable=False),
        sa.Column('full_name', sa.String(255), nullable=False),
        sa.Column('title', sa.String(100), default='Chief Financial Officer'),
        sa.Column('role', sa.String(50), default='EXECUTIVE_CFO'),
        sa.Column('avatar_url', sa.Text(), nullable=True),
        sa.Column('preferred_currency', sa.String(3), default='USD'),
        sa.Column('is_active', sa.Boolean(), default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index('ix_users_email', 'users', ['email'], unique=True)

    # 2. User Accounts table
    op.create_table(
        'user_accounts',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('institution_name', sa.String(255), nullable=False),
        sa.Column('account_number_mask', sa.String(20), nullable=False),
        sa.Column('account_type', sa.String(50), nullable=False),
        sa.Column('current_balance', sa.Numeric(18, 2), default=0.00, nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('is_liquid', sa.Boolean(), default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index('ix_user_accounts_user_id', 'user_accounts', ['user_id'])

    # 3. Transactions table
    op.create_table(
        'transactions',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('account_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('user_accounts.id', ondelete='SET NULL'), nullable=True),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('category', sa.String(100), nullable=False),
        sa.Column('amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('type', sa.String(50), nullable=False),
        sa.Column('status', sa.String(50), default='COMPLETED'),
        sa.Column('transaction_date', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('notes', sa.Text(), nullable=True),
        sa.Column('tags', postgresql.ARRAY(sa.String()), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )
    op.create_index('ix_transactions_user_id', 'transactions', ['user_id'])
    op.create_index('ix_transactions_date', 'transactions', ['transaction_date'])

    # 4. Categories table
    op.create_table(
        'categories',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=True),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('slug', sa.String(100), nullable=False),
        sa.Column('type', sa.String(20), default='EXPENSE'),
        sa.Column('color_hex', sa.String(20), default='#d4af37'),
        sa.Column('icon', sa.String(50), default='payments'),
        sa.Column('is_system_default', sa.Boolean(), default=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 5. Budgets table
    op.create_table(
        'budgets',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('category', sa.String(100), nullable=False),
        sa.Column('target_amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('period', sa.String(20), default='MONTHLY'),
        sa.Column('start_date', sa.DateTime(timezone=True), nullable=False),
        sa.Column('end_date', sa.DateTime(timezone=True), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 6. Recurring Payments table
    op.create_table(
        'recurring_payments',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('account_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('user_accounts.id', ondelete='SET NULL'), nullable=True),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('payee', sa.String(255), nullable=False),
        sa.Column('category', sa.String(100), nullable=False),
        sa.Column('amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('frequency', sa.String(50), default='MONTHLY'),
        sa.Column('next_billing_date', sa.Date(), nullable=False),
        sa.Column('is_active', sa.Boolean(), default=True),
        sa.Column('auto_pay', sa.Boolean(), default=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 7. Debts table
    op.create_table(
        'debts',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('lender', sa.String(255), nullable=False),
        sa.Column('debt_type', sa.String(50), default='MORTGAGE'),
        sa.Column('principal_amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('remaining_balance', sa.Numeric(18, 2), nullable=False),
        sa.Column('interest_rate_pct', sa.Numeric(5, 2), nullable=False),
        sa.Column('monthly_payment', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('maturity_date', sa.Date(), nullable=True),
        sa.Column('status', sa.String(50), default='ACTIVE'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 8. Investments table
    op.create_table(
        'investments',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('symbol', sa.String(50), nullable=False),
        sa.Column('name', sa.String(255), nullable=False),
        sa.Column('asset_class', sa.String(50), nullable=False),
        sa.Column('quantity', sa.Numeric(18, 4), default=1.0000),
        sa.Column('invested_amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('current_value', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('unrealized_pnl', sa.Numeric(18, 2), default=0.00),
        sa.Column('unrealized_pnl_pct', sa.Numeric(8, 4), default=0.00),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 9. SIPs table
    op.create_table(
        'sips',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('plan_name', sa.String(255), nullable=False),
        sa.Column('target_asset', sa.String(255), nullable=False),
        sa.Column('amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('frequency', sa.String(50), default='MONTHLY'),
        sa.Column('execution_day_of_month', sa.Integer(), default=1),
        sa.Column('next_execution_date', sa.Date(), nullable=False),
        sa.Column('is_active', sa.Boolean(), default=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 10. Portfolio Assets table
    op.create_table(
        'portfolio_assets',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('asset_class', sa.String(50), nullable=False),
        sa.Column('ticker', sa.String(50), nullable=True),
        sa.Column('asset_name', sa.String(255), nullable=False),
        sa.Column('quantity', sa.Numeric(18, 4), default=1.0000),
        sa.Column('unit_purchase_price', sa.Numeric(18, 2), nullable=True),
        sa.Column('current_unit_price', sa.Numeric(18, 2), nullable=True),
        sa.Column('total_valuation', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('unrealized_gain_pct', sa.Numeric(6, 2), nullable=True),
        sa.Column('risk_level', sa.String(50), default='MODERATE'),
        sa.Column('last_priced_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 11. Liabilities table
    op.create_table(
        'liabilities',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('name', sa.String(255), nullable=False),
        sa.Column('category', sa.String(100), default='SHORT_TERM'),
        sa.Column('amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 12. Wealth Goals table
    op.create_table(
        'wealth_goals',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('name', sa.String(255), nullable=False),
        sa.Column('category', sa.String(100), nullable=False),
        sa.Column('target_amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('current_amount', sa.Numeric(18, 2), default=0.00),
        sa.Column('deadline_date', sa.Date(), nullable=True),
        sa.Column('status', sa.String(50), default='ON_TRACK'),
        sa.Column('color_hex', sa.String(20), default='#d4af37'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 13. Upcoming Commitments table
    op.create_table(
        'upcoming_commitments',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('entity_name', sa.String(255), nullable=False),
        sa.Column('amount', sa.Numeric(18, 2), nullable=False),
        sa.Column('currency', sa.String(3), default='USD'),
        sa.Column('due_date', sa.Date(), nullable=False),
        sa.Column('is_urgent', sa.Boolean(), default=False),
        sa.Column('status', sa.String(50), default='SCHEDULED'),
        sa.Column('account_origin', sa.String(255), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 14. AI Insights table
    op.create_table(
        'ai_insights',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('type', sa.String(50), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('potential_impact_amount', sa.Numeric(18, 2), nullable=True),
        sa.Column('confidence_score', sa.Numeric(4, 2), default=0.85),
        sa.Column('action_text', sa.String(100), default='EXECUTE STRATEGY'),
        sa.Column('action_type', sa.String(100), nullable=True),
        sa.Column('status', sa.String(50), default='DETECTED'),
        sa.Column('action_payload', postgresql.JSONB(astext_type=sa.Text()), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('executed_at', sa.DateTime(timezone=True), nullable=True),
    )

    # 15. Financial Memory table
    op.create_table(
        'financial_memory',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('insight_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('ai_insights.id', ondelete='SET NULL'), nullable=True),
        sa.Column('event_type', sa.String(100), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('amount_impacted', sa.Numeric(18, 2), nullable=True),
        sa.Column('metadata', postgresql.JSONB(astext_type=sa.Text()), nullable=True),
        sa.Column('logged_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 16. Forecasts table
    op.create_table(
        'forecasts',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('horizon', sa.String(50), default='24_MONTHS'),
        sa.Column('projected_total_gain_pct', sa.Numeric(6, 2), nullable=False),
        sa.Column('baseline_ending_aum', sa.Numeric(18, 2), nullable=False),
        sa.Column('confidence_interval_95', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('quarters_data', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 17. Reports table
    op.create_table(
        'reports',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('report_type', sa.String(50), nullable=False),
        sa.Column('period', sa.String(50), nullable=False),
        sa.Column('summary_text', sa.Text(), nullable=True),
        sa.Column('report_data', postgresql.JSONB(astext_type=sa.Text()), nullable=False),
        sa.Column('file_url', sa.String(512), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 18. Notifications table
    op.create_table(
        'notifications',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('message', sa.Text(), nullable=False),
        sa.Column('type', sa.String(50), default='INFO'),
        sa.Column('priority', sa.String(20), default='MEDIUM'),
        sa.Column('is_read', sa.Boolean(), default=False),
        sa.Column('action_url', sa.String(512), nullable=True),
        sa.Column('payload', postgresql.JSONB(astext_type=sa.Text()), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 19. AI Conversations table
    op.create_table(
        'ai_conversations',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id', ondelete='CASCADE'), nullable=False),
        sa.Column('session_id', sa.String(100), unique=True, nullable=False),
        sa.Column('title', sa.String(255), default='Strategic Discussion'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 20. AI Messages table
    op.create_table(
        'ai_messages',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('conversation_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('ai_conversations.id', ondelete='CASCADE'), nullable=False),
        sa.Column('role', sa.String(20), nullable=False),
        sa.Column('headline', sa.String(100), nullable=True),
        sa.Column('text', sa.Text(), nullable=False),
        sa.Column('breakdown_data', postgresql.JSONB(astext_type=sa.Text()), nullable=True),
        sa.Column('recommendation', postgresql.JSONB(astext_type=sa.Text()), nullable=True),
        sa.Column('suggested_follow_ups', postgresql.JSONB(astext_type=sa.Text()), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )


def downgrade() -> None:
    op.drop_table('ai_messages')
    op.drop_table('ai_conversations')
    op.drop_table('notifications')
    op.drop_table('reports')
    op.drop_table('forecasts')
    op.drop_table('financial_memory')
    op.drop_table('ai_insights')
    op.drop_table('upcoming_commitments')
    op.drop_table('wealth_goals')
    op.drop_table('liabilities')
    op.drop_table('portfolio_assets')
    op.drop_table('sips')
    op.drop_table('investments')
    op.drop_table('debts')
    op.drop_table('recurring_payments')
    op.drop_table('budgets')
    op.drop_table('categories')
    op.drop_table('transactions')
    op.drop_table('user_accounts')
    op.drop_table('users')
