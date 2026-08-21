import requests
import sys

BASE_URL = "http://localhost:8000"

def test_flow():
    print("🚀 Starting End-to-End Automated Testing for INR & Fixed Expense System...")
    
    # 1. Health Check
    r = requests.get(f"{BASE_URL}/health")
    assert r.status_code == 200, f"Health check failed: {r.text}"
    print("  ✅ GET /health -> 200 OK")

    # 2. Login Master User (Afsal Kallingal)
    r = requests.post(
        f"{BASE_URL}/api/v1/auth/login",
        json={"identifier": "afsalkallingal7@gmail.com", "passcode": "inapp@281088"}
    )
    assert r.status_code == 200, f"Login failed: {r.text}"
    login_data = r.json()["data"]
    token = login_data["accessToken"]
    user = login_data["user"]
    assert user["email"] == "afsalkallingal7@gmail.com"
    assert user["preferredCurrency"] == "INR"
    print("  ✅ POST /api/v1/auth/login -> 200 OK (Afsal Kallingal authenticated in INR)")

    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

    # 3. GET /api/v1/auth/me
    r = requests.get(f"{BASE_URL}/api/v1/auth/me", headers=headers)
    assert r.status_code == 200, f"Auth me failed: {r.text}"
    assert r.json()["data"]["currencySymbol"] == "₹"
    print("  ✅ GET /api/v1/auth/me -> 200 OK (Symbol: ₹)")

    # 4. GET Dashboard Summary
    r = requests.get(f"{BASE_URL}/api/v1/dashboard/summary?currency=INR", headers=headers)
    assert r.status_code == 200, f"Dashboard summary failed: {r.text}"
    kpis = r.json()["data"]["kpis"]
    print(f"  ✅ GET /api/v1/dashboard/summary -> 200 OK (Monthly Expenses: {kpis['monthlyBurn']['formatted']}, Monthly Inflow: {kpis['monthlyRevenue']['formatted']}, Net: {kpis['netProfit']['formatted']})")

    # 5. List Fixed Monthly Expenses
    r = requests.get(f"{BASE_URL}/api/v1/recurring-payments", headers=headers)
    assert r.status_code == 200, f"List recurring failed: {r.text}"
    fixed_list = r.json()["data"]
    assert len(fixed_list) >= 5
    print(f"  ✅ GET /api/v1/recurring-payments -> 200 OK ({len(fixed_list)} fixed monthly bills active)")

    # 6. Create New Fixed Expense (e.g. Fiber Internet)
    r = requests.post(
        f"{BASE_URL}/api/v1/recurring-payments",
        headers=headers,
        json={
            "title": "Jio Fiber High Speed Broadband",
            "payee": "Reliance Jio Infocomm",
            "category": "UTILITIES",
            "amount": 1499.00,
            "dueDayOfMonth": 18,
            "autoPay": True
        }
    )
    assert r.status_code == 201, f"Create recurring failed: {r.text}"
    new_fixed_id = r.json()["data"]["id"]
    print(f"  ✅ POST /api/v1/recurring-payments -> 201 Created (ID: {new_fixed_id})")

    # 7. Create Custom Expense Transaction
    r = requests.post(
        f"{BASE_URL}/api/v1/transactions",
        headers=headers,
        json={
            "title": "Family Weekend Dinner at Taj Gateway",
            "category": "DINING",
            "amount": 8500.00,
            "type": "OUTFLOW",
            "account": "HDFC Bank - Primary Operating",
            "notes": "Paid via HDFC UPI"
        }
    )
    assert r.status_code == 201, f"Create expense failed: {r.text}"
    new_tx_id = r.json()["data"]["id"]
    print(f"  ✅ POST /api/v1/transactions (Expense) -> 201 Created (ID: {new_tx_id})")

    # 8. Create Custom Income Transaction
    r = requests.post(
        f"{BASE_URL}/api/v1/transactions",
        headers=headers,
        json={
            "title": "Commercial Property Rental Inflow",
            "category": "RENTAL_INCOME",
            "amount": 65000.00,
            "type": "INFLOW",
            "account": "ICICI Bank - Wealth Reserve",
            "notes": "August commercial tenant payout"
        }
    )
    assert r.status_code == 201, f"Create income failed: {r.text}"
    print(f"  ✅ POST /api/v1/transactions (Income) -> 201 Created")

    # 9. Delete a transaction
    r = requests.delete(f"{BASE_URL}/api/v1/transactions/{new_tx_id}", headers=headers)
    assert r.status_code == 200, f"Delete transaction failed: {r.text}"
    print(f"  ✅ DELETE /api/v1/transactions/{new_tx_id} -> 200 OK")

    # 10. Delete the created fixed expense
    r = requests.delete(f"{BASE_URL}/api/v1/recurring-payments/{new_fixed_id}", headers=headers)
    assert r.status_code == 200, f"Delete recurring failed: {r.text}"
    print(f"  ✅ DELETE /api/v1/recurring-payments/{new_fixed_id} -> 200 OK")

    # 11. Test Registration of a New User
    test_reg_email = "newmember.test@kratos.finance"
    r = requests.post(
        f"{BASE_URL}/api/v1/auth/register",
        json={
            "fullName": "Test Executive Member",
            "email": test_reg_email,
            "password": "testpassword123",
            "preferredCurrency": "INR"
        }
    )
    if r.status_code == 201:
        print("  ✅ POST /api/v1/auth/register -> 201 Created (New User Registered successfully)")
    elif r.status_code == 409:
        print("  ✅ POST /api/v1/auth/register -> 409 Conflict (User already exists handled gracefully)")
    else:
        raise AssertionError(f"Register failed: {r.text}")

    print("\n🎉 ALL 11 TESTS PASSED WITH 100% SUCCESS!")

if __name__ == "__main__":
    test_flow()
