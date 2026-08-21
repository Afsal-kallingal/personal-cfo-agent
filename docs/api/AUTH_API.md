# KRATOS Auth & Identity API Specification

## Endpoints

### 1. `POST /api/v1/auth/login`
Authenticates an executive or administrator into the KRATOS Private Wealth OS.

#### Request Headers
| Header | Type | Required | Description |
|---|---|---|---|
| `Content-Type` | string | Yes | `application/json` |

#### Request Body
```json
{
  "identifier": "mohammed.afsal@kratos.finance",
  "passcode": "••••••••",
  "rememberTrust": true,
  "deviceFingerprint": "fp_macbook_pro_m3_89a2"
}
```

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900,
    "user": {
      "id": "usr_cfo_01",
      "name": "Mohammed Afsal",
      "email": "mohammed.afsal@kratos.finance",
      "role": "EXECUTIVE_CFO",
      "title": "Chief Financial Officer",
      "avatarUrl": "https://lh3.googleusercontent.com/aida-public/AB6AXuAiNa1eI2r3NnzF_ucl64VnIM_exMtP891dDJcTsgQ3nGfxK3KEswXDZK4c2nt_VyzUg9ww6GqJjQfQG6j9Tafl4Vitt27p6wK_HmOZJGtcsn9ELSqiY07aE_000GnCguO-rOgoelswaI_wkbPj3bVcri9nc-g4arwYNamjmLdPcm1Dyuqk1sJtB17Ef0gLTABL1WCOhUFV-AKbgjF5FEwNxQy29tMIVtz2Z6ZMcy6bVNBIH5IOq9O5LA",
      "preferredCurrency": "USD",
      "lastLogin": "2026-08-21T07:13:50.000Z",
      "securityTier": "TIER_1_SOVEREIGN"
    }
  },
  "metadata": {
    "timestamp": "2026-08-21T07:13:54.000Z",
    "requestId": "req_auth_101"
  }
}
```

---

### 2. `GET /api/v1/auth/me`
Fetches the currently authenticated session profile.

#### Request Headers
| Header | Type | Required | Description |
|---|---|---|---|
| `Authorization` | string | Yes | `Bearer <access_token>` |

#### Response (`200 OK`)
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": "usr_cfo_01",
    "name": "Mohammed Afsal",
    "email": "mohammed.afsal@kratos.finance",
    "role": "EXECUTIVE_CFO",
    "title": "Chief Financial Officer",
    "preferredCurrency": "USD",
    "currencySymbol": "$",
    "notificationsCount": 3,
    "hasAiCfoAccess": true
  }
}
```

---

### 3. `POST /api/v1/auth/request-access`
Submits an application for private wealth management access.

#### Request Body
```json
{
  "fullName": "Alexander Vance",
  "email": "a.vance@vanceholdings.ch",
  "organization": "Vance Family Office",
  "estimatedAUM": "50M_PLUS",
  "jurisdiction": "SWITZERLAND"
}
```

#### Response (`201 Created`)
```json
{
  "success": true,
  "statusCode": 201,
  "data": {
    "referenceId": "REQ-PVT-2026-8891",
    "status": "UNDER_REVIEW",
    "message": "Your private wealth management application has been encrypted and submitted to the Managing Partners."
  }
}
```
