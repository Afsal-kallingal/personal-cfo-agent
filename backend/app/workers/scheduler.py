from apscheduler.schedulers.asyncio import AsyncIOScheduler
from app.core.logging import logger
from app.workers.tasks import (
    process_recurring_payments,
    run_ai_anomaly_detection,
    sync_market_prices,
)

scheduler = AsyncIOScheduler()


def start_scheduler() -> None:
    """Configures and starts the background task scheduler."""
    scheduler.add_job(sync_market_prices, "interval", minutes=15, id="sync_market_prices")
    scheduler.add_job(process_recurring_payments, "cron", hour=0, minute=5, id="process_recurring_payments")
    scheduler.add_job(run_ai_anomaly_detection, "interval", hours=4, id="run_ai_anomaly_detection")

    scheduler.start()
    logger.info("Background AsyncIOScheduler started.")


def stop_scheduler() -> None:
    """Shuts down the background task scheduler."""
    if scheduler.running:
        scheduler.shutdown(wait=False)
        logger.info("Background AsyncIOScheduler stopped.")
