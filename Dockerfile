# =========================================================================
# KRATOS Personal CFO — All-in-One Multi-Runtime Container (Python + Node.js)
# =========================================================================
FROM python:3.11-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    NODE_ENV=development \
    PORT=8000 \
    VITE_PORT=3000

# Install system dependencies, Node.js 20.x and Supervisor
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    gnupg \
    build-essential \
    libpq-dev \
    supervisor \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# 1. Install Backend Python Dependencies
COPY backend/pyproject.toml /app/backend/
RUN cd /app/backend && \
    pip install --no-cache-dir pip -U && \
    pip install --no-cache-dir .

# 2. Install Frontend Node.js Dependencies
COPY frontend/package.json /app/frontend/
RUN cd /app/frontend && \
    npm install

# 3. Copy Supervisor Configuration and Entrypoint
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf
COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

# 4. Copy full project source code
COPY backend /app/backend
COPY frontend /app/frontend
COPY .env* /app/

# Expose ports: 3000 (Frontend Vite app) and 8000 (Backend FastAPI)
EXPOSE 3000 8000

ENTRYPOINT ["/app/start.sh"]
