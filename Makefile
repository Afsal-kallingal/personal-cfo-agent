.PHONY: up down restart build logs status migrate seed shell

# Starts the all-in-one container (Frontend + Backend)
up:
	docker compose up -d --build

# Stops and removes the container
down:
	docker compose down

# Restarts the running container
restart:
	docker compose restart

# Rebuilds the container from scratch
build:
	docker compose build --no-cache

# Follows container logs
logs:
	docker compose logs -f kratos

# Checks container status
status:
	docker compose ps

# Runs Alembic database migrations against Neon DB
migrate:
	docker compose exec -w /app/backend -e PYTHONPATH=/app/backend kratos alembic upgrade head

# Seeds initial demo executive data against Neon DB
seed:
	docker compose exec -w /app/backend -e PYTHONPATH=/app/backend kratos python scripts/seed.py

# Opens an interactive shell inside the container
shell:
	docker compose exec -e PYTHONPATH=/app/backend kratos /bin/bash
