from app.core.logging import logger


async def sync_market_prices() -> None:
    """Background task to fetch latest ticker prices for public securities and update holdings."""
    logger.info("Executing background task: Syncing market prices for portfolio assets...")


async def process_recurring_payments() -> None:
    """Background task to process due auto-payments, subscriptions and loan amortizations."""
    logger.info("Executing background task: Evaluating scheduled and recurring payments...")


async def run_ai_anomaly_detection() -> None:
    """Background task to evaluate spending spikes, tax liabilities, and generate AI insights."""
    logger.info("Executing background task: Running AI anomaly detection & strategic foresight models...")
