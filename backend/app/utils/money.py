from decimal import Decimal, ROUND_HALF_UP


def format_currency_short(amount: float | Decimal, currency: str = "USD") -> str:
    """Formats large monetary numbers into executive shorthand (e.g. $42.8M, $850k)."""
    val = float(amount)
    symbol = "$" if currency == "USD" else ("₹" if currency == "INR" else "€" if currency == "EUR" else "£")

    if abs(val) >= 1_000_000_000:
        return f"{symbol}{val / 1_000_000_000:.1f}B"
    elif abs(val) >= 1_000_000:
        return f"{symbol}{val / 1_000_000:.1f}M"
    elif abs(val) >= 1_000:
        return f"{symbol}{val / 1_000:.0f}K"
    else:
        return f"{symbol}{val:,.2f}"


def quantize_money(amount: float | Decimal) -> Decimal:
    """Rounds monetary value to 2 decimal places safely."""
    return Decimal(str(amount)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
