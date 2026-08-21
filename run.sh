#!/bin/bash
# =========================================================================
# KRATOS Personal CFO — CLI Container Management Script
# =========================================================================

set -e

COMMAND="${1:-up}"

case "$COMMAND" in
  up)
    echo "🚀 Starting KRATOS Personal CFO container with Neon PostgreSQL..."
    docker compose up -d --build
    echo ""
    echo "=========================================================="
    echo "🎉 KRATOS Personal CFO is running!"
    echo "🌐 Frontend Dashboard: http://localhost:3000"
    echo "⚡ Backend API:        http://localhost:8000"
    echo "📚 Interactive Docs:   http://localhost:8000/docs"
    echo "❤️ Health Check:       http://localhost:8000/health"
    echo "=========================================================="
    ;;

  down)
    echo "🛑 Stopping and removing KRATOS container..."
    docker compose down
    echo "✅ Container stopped successfully."
    ;;

  restart)
    echo "🔄 Restarting KRATOS container..."
    docker compose restart
    ;;

  build)
    echo "🔨 Rebuilding KRATOS container image..."
    docker compose build --no-cache
    ;;

  logs)
    docker compose logs -f kratos
    ;;

  status)
    docker compose ps
    ;;

  migrate)
    echo "⚙️ Running database migrations against Neon PostgreSQL..."
    docker compose exec -w /app/backend -e PYTHONPATH=/app/backend kratos alembic upgrade head
    ;;

  seed)
    echo "🌱 Seeding initial demo executive data against Neon PostgreSQL..."
    docker compose exec -w /app/backend -e PYTHONPATH=/app/backend kratos python scripts/seed.py
    ;;

  shell)
    echo "💻 Opening interactive bash session inside container..."
    docker compose exec -e PYTHONPATH=/app/backend kratos /bin/bash
    ;;

  *)
    echo "Usage: ./run.sh {up|down|restart|build|logs|status|migrate|seed|shell}"
    exit 1
    ;;
esac
