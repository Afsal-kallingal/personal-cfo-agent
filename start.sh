#!/bin/bash
set -e

echo "=========================================================="
echo "🚀 KRATOS Personal CFO — All-in-One Container Starting"
echo "=========================================================="

cd /app/backend

# Verify Neon DB and run Alembic migrations safely
echo "🗄️ Checking Neon PostgreSQL database connection & running migrations..."
python3 - << 'EOF'
import asyncio
import os
import sys
from sqlalchemy import text
from app.core.config import settings
from app.core.database import async_session_maker

async def verify_db():
    if not settings.DATABASE_URL:
        print("⚠️ No DATABASE_URL configured.")
        return
    try:
        async with async_session_maker() as session:
            await session.execute(text("SELECT 1"))
        print("✅ Successfully connected to Neon PostgreSQL database.")
    except Exception as e:
        print(f"⚠️ Neon DB check notice: {e}")

asyncio.run(verify_db())
EOF

# Run Alembic migrations
if [ -n "$DATABASE_URL" ] || [ -n "$DATABASE_URL_SYNC" ]; then
    echo "⚙️ Running database migrations (alembic upgrade head)..."
    alembic upgrade head || echo "⚠️ Migration completed or skipped."
fi

# Optional seed execution on container startup if requested
if [ "$1" = "seed" ]; then
    echo "🌱 Seeding initial demo data..."
    python3 scripts/seed.py || true
fi

echo "✨ Starting Supervisor to manage Frontend (Port 3000) & Backend (Port 8000)..."
exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf
