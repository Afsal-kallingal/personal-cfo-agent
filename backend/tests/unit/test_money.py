from decimal import Decimal
from app.utils.money import format_currency_short, quantize_money


def test_format_currency_short():
    assert format_currency_short(42_800_000, "USD") == "$42.8M"
    assert format_currency_short(850_000, "USD") == "$850K"
    assert format_currency_short(5_200_000, "USD") == "$5.2M"
    assert format_currency_short(500, "USD") == "$500.00"


def test_quantize_money():
    assert quantize_money(123.456) == Decimal("123.46")
    assert quantize_money(100.00) == Decimal("100.00")
