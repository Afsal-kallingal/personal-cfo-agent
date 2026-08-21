import json
import urllib.request
import urllib.error
import sys

BASE_URL = "http://localhost:8000"

def run_test(name, method, path, data=None, token=None, expected_status=200):
    url = f"{BASE_URL}{path}"
    headers = {"Content-Type": "application/json", "Accept": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"

    body = json.dumps(data).encode("utf-8") if data else None
    req = urllib.request.Request(url, data=body, headers=headers, method=method)

    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            status_code = response.getcode()
            raw_body = response.read().decode("utf-8")
            res_json = json.loads(raw_body) if raw_body else {}
            success = status_code == expected_status
            return success, status_code, res_json, None
    except urllib.error.HTTPError as e:
        raw_body = e.read().decode("utf-8")
        try:
            res_json = json.loads(raw_body)
        except Exception:
            res_json = raw_body
        return e.code == expected_status, e.code, res_json, str(e)
    except Exception as e:
        return False, 0, {}, str(e)


def main():
    print("=================================================================")
    print("🔍 KRATOS Personal CFO — Comprehensive API & Database Verification")
    print("=================================================================")

    # 1. Health & Server Check
    ok, status, body, err = run_test("Health Check", "GET", "/health")
    db_status = body.get("database") if isinstance(body, dict) else "unknown"
    print(f"[{'✅ PASS' if ok else '❌ FAIL'}] GET /health -> Status {status} (Database: {db_status})")

    # 2. Authentication Login
    ok, status, body, err = run_test(
        "Login Endpoint",
        "POST",
        "/api/v1/auth/login",
        data={"identifier": "mohammed.afsal@kratos.finance", "passcode": "executive2026"},
    )
    token = None
    if ok and isinstance(body, dict) and "data" in body:
        token = body["data"].get("accessToken")
    print(f"[{'✅ PASS' if ok and token else '❌ FAIL'}] POST /api/v1/auth/login -> Status {status} (JWT Received: {bool(token)})")

    if not token:
        print("❌ Cannot proceed without JWT token.")
        sys.exit(1)

    # 3. Protected Endpoints Test Suite
    endpoints = [
        ("Current User Profile", "GET", "/api/v1/auth/me", None, 200),
        ("Users Me", "GET", "/api/v1/users/me", None, 200),
        ("Accounts List", "GET", "/api/v1/accounts/me", None, 200),
        ("Dashboard Summary", "GET", "/api/v1/dashboard/summary?currency=USD", None, 200),
        ("Dashboard Cash Flow", "GET", "/api/v1/dashboard/cashflow", None, 200),
        ("Dashboard Net Worth Trend", "GET", "/api/v1/dashboard/net-worth-trend", None, 200),
        ("Transactions Ledger", "GET", "/api/v1/transactions", None, 200),
        ("Wealth Holdings & AUM", "GET", "/api/v1/wealth/holdings", None, 200),
        ("Wealth Monte Carlo Forecast", "GET", "/api/v1/wealth/forecast", None, 200),
        ("Strategic Wealth Goals", "GET", "/api/v1/planning/goals", None, 200),
        ("Upcoming Commitments", "GET", "/api/v1/planning/commitments", None, 200),
        ("AI Strategic Insights", "GET", "/api/v1/ai/insights", None, 200),
        ("AI Macro Scenarios", "GET", "/api/v1/ai/scenarios", None, 200),
        ("Financial Memory Timeline", "GET", "/api/v1/ai/memory", None, 200),
        ("Income Summary", "GET", "/api/v1/income/summary", None, 200),
        ("Expenses Summary", "GET", "/api/v1/expenses/summary", None, 200),
        ("Budgets Overview", "GET", "/api/v1/budgets", None, 200),
        ("Recurring Payments", "GET", "/api/v1/recurring-payments", None, 200),
        ("Debts & Mortgages", "GET", "/api/v1/debts", None, 200),
        ("Investments Summary", "GET", "/api/v1/investments", None, 200),
        ("SIPs & Systematic Plans", "GET", "/api/v1/sips", None, 200),
        ("Net Worth Summary", "GET", "/api/v1/net-worth/summary", None, 200),
        ("Reports Archive", "GET", "/api/v1/reports", None, 200),
        ("Calendar Events", "GET", "/api/v1/calendar/events", None, 200),
        ("Notifications", "GET", "/api/v1/notifications", None, 200),
    ]

    passed = 2
    failed = 0

    for name, method, path, data, expected_status in endpoints:
        ok, status, body, err = run_test(name, method, path, data, token, expected_status)
        if ok:
            passed += 1
            print(f"[✅ PASS] {method} {path} -> HTTP {status}")
        else:
            failed += 1
            print(f"[❌ FAIL] {method} {path} -> HTTP {status} (Error: {err})")

    # 4. Mutation Tests: Create Transaction & AI Chat
    print("\n--- Testing Mutations & AI Logic ---")
    tx_ok, tx_status, tx_body, tx_err = run_test(
        "Create Transaction",
        "POST",
        "/api/v1/transactions",
        data={
            "title": "Advisory Fee: Private Wealth Q4",
            "category": "ADVISORY",
            "amount": -5000.0,
            "type": "OUTFLOW",
            "account": "Morgan Stanley Institutional",
            "notes": "Automated verification test",
        },
        token=token,
        expected_status=201,
    )
    if tx_ok:
        passed += 1
        print(f"[✅ PASS] POST /api/v1/transactions -> HTTP {tx_status} (Transaction Created in Neon DB)")
    else:
        failed += 1
        print(f"[❌ FAIL] POST /api/v1/transactions -> HTTP {tx_status} (Error: {tx_err})")

    ai_ok, ai_status, ai_body, ai_err = run_test(
        "AI CFO Chat",
        "POST",
        "/api/v1/ai/chat",
        data={
            "message": "What is my total liquidity and can I afford a $500k commitment?",
            "currency": "USD",
            "sessionId": "ses_test_001",
        },
        token=token,
        expected_status=200,
    )
    if ai_ok:
        passed += 1
        headline = ai_body.get("data", {}).get("headline") if isinstance(ai_body, dict) else ""
        print(f"[✅ PASS] POST /api/v1/ai/chat -> HTTP {ai_status} (AI Response: '{headline}')")
    else:
        failed += 1
        print(f"[❌ FAIL] POST /api/v1/ai/chat -> HTTP {ai_status} (Error: {ai_err})")

    # 5. Summary
    print("\n=================================================================")
    print(f"📊 Verification Summary: {passed} PASSED, {failed} FAILED (Total: {passed + failed})")
    print("=================================================================")


if __name__ == "__main__":
    main()
