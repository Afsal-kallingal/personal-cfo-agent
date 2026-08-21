from datetime import datetime, timezone


def utc_now() -> datetime:
    """Returns current datetime in UTC timezone."""
    return datetime.now(timezone.utc)


def format_executive_timestamp(dt: datetime) -> str:
    """Formats a datetime to executive-friendly format (e.g. 'Oct 24, 11:05 AM')."""
    return dt.strftime("%b %d, %I:%M %p")
