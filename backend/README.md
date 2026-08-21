# KRATOS Personal CFO — Backend Service

Executive-grade financial operating system backend built with FastAPI, PostgreSQL, SQLAlchemy 2.0 (Async), Alembic, and Gemini/LLM AI Orchestration.

---

## 🏛 Architecture & Folder Layout

```
backend/
├── app/
│   ├── main.py                  # Application entrypoint, middleware, lifespan & exception handlers
│   ├── core/                    # Security, database connection, config, logging, standard envelopes
│   ├── api/                     # REST API versioned endpoints
│   │   ├── deps.py              # Dependency injection (Auth, DB, Permissions)
│   │   └── v1/                  # V1 routers (Auth, Dashboard, AI CFO, Transactions, Wealth, etc.)
│   ├── models/                  # SQLAlchemy 2.0 ORM domain entities
│   ├── schemas/                 # Pydantic v2 schemas and DTO contracts
│   ├── services/                # Business logic, analytics calculations, Monte Carlo, AI pipelines
│   ├── repositories/            # Data access layer / repository pattern
│   ├── workers/                 # Background tasks, sync jobs, and scheduled actions
│   └── utils/                   # Financial rounding, pagination helpers, ISO currency handling
├── alembic/                     # Database migrations
├── tests/                       # Unit, integration, and API test suites
└── scripts/                     # Seed scripts & CLI utilities
```

---

## 🚀 Quickstart

### 1. Prerequisites
- Python 3.11+
- PostgreSQL 15+
- Virtual Environment tool (`venv` or `poetry`)

### 2. Environment Configuration
```bash
cp .env.example .env
```

### 3. Installation & Run
```bash
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"

# Run database migrations
alembic upgrade head

# Start local development server
uvicorn app.main:app --reload --port 8000
```

### 4. Interactive API Documentation
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
- OpenAPI JSON: `http://localhost:8000/api/v1/openapi.json`
