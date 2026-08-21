import argparse
import asyncio
import os
import sys

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.core.database import async_session_maker
from app.core.security import get_password_hash
from app.models.user import User, UserRole


async def create_admin(email: str, password: str, name: str) -> None:
    async with async_session_maker() as session:
        admin = User(
            email=email,
            passcode_hash=get_password_hash(password),
            full_name=name,
            title="Managing Partner & Family Office Admin",
            role=UserRole.FAMILY_OFFICE_ADMIN,
            preferred_currency="USD",
        )
        session.add(admin)
        await session.commit()
        print(f"Created administrator account: {email}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Create a new KRATOS administrator user")
    parser.add_argument("--email", required=True, help="Administrator email")
    parser.add_argument("--password", required=True, help="Administrator passcode")
    parser.add_argument("--name", default="Admin User", help="Full name")
    args = parser.parse_args()

    asyncio.run(create_admin(args.email, args.password, args.name))
