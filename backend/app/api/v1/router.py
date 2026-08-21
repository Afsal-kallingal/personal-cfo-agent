from fastapi import APIRouter

from app.api.v1.auth import router as auth_router
from app.api.v1.users import router as users_router
from app.api.v1.dashboard import router as dashboard_router
from app.api.v1.transactions import router as transactions_router
from app.api.v1.wealth import router as wealth_router
from app.api.v1.ai_cfo import router as ai_cfo_router
from app.api.v1.goals import router as goals_router
from app.api.v1.forecasts import router as forecasts_router
from app.api.v1.accounts import router as accounts_router
from app.api.v1.income import router as income_router
from app.api.v1.expenses import router as expenses_router
from app.api.v1.budgets import router as budgets_router
from app.api.v1.recurring_payments import router as recurring_router
from app.api.v1.debts import router as debts_router
from app.api.v1.investments import router as investments_router
from app.api.v1.sips import router as sips_router
from app.api.v1.net_worth import router as net_worth_router
from app.api.v1.reports import router as reports_router
from app.api.v1.calendar import router as calendar_router
from app.api.v1.insights import router as insights_router
from app.api.v1.notifications import router as notifications_router

api_v1_router = APIRouter()

# Core Authentication & Profile
api_v1_router.include_router(auth_router)
api_v1_router.include_router(users_router)
api_v1_router.include_router(accounts_router)

# Executive Dashboard & KPIs
api_v1_router.include_router(dashboard_router)
api_v1_router.include_router(net_worth_router)

# Transactions, Cash Flow & Operations
api_v1_router.include_router(transactions_router)
api_v1_router.include_router(income_router)
api_v1_router.include_router(expenses_router)
api_v1_router.include_router(budgets_router)
api_v1_router.include_router(recurring_router)
api_v1_router.include_router(debts_router)

# Wealth, Holdings & Portfolio
api_v1_router.include_router(wealth_router)
api_v1_router.include_router(investments_router)
api_v1_router.include_router(sips_router)

# Planning, Goals, Forecasts & Schedules
api_v1_router.include_router(goals_router)
api_v1_router.include_router(forecasts_router)
api_v1_router.include_router(calendar_router)
api_v1_router.include_router(reports_router)

# AI CFO Intelligence & Insights
api_v1_router.include_router(ai_cfo_router)
api_v1_router.include_router(insights_router)
api_v1_router.include_router(notifications_router)
