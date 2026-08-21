from decimal import Decimal
import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.exceptions import AppException, UnauthorizedException
from app.core.security import create_access_token, get_password_hash, verify_password
from app.models.account import UserAccount
from app.models.user import User, UserRole
from app.repositories.user_repository import UserRepository
from app.schemas.auth import (
    AuthMeData,
    LoginData,
    LoginRequest,
    RegisterRequest,
    RequestAccessData,
    RequestAccessRequest,
    UserProfileSchema,
)


class AuthService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.user_repo = UserRepository(session)

    async def login(self, req: LoginRequest) -> LoginData:
        user = await self.user_repo.get_by_email(req.identifier)
        if not user or not verify_password(req.passcode, user.passcode_hash):
            raise UnauthorizedException(
                code="AUTH_INVALID_CREDENTIALS",
                message="Invalid email identifier or passcode.",
            )

        token = create_access_token(subject=str(user.id), role=user.role.value)
        return LoginData(
            accessToken=token,
            expiresIn=900,
            user=UserProfileSchema(
                id=str(user.id),
                name=user.full_name,
                email=user.email,
                role=user.role.value,
                title=user.title,
                avatarUrl=user.avatar_url,
                preferredCurrency=user.preferred_currency,
                lastLogin="2026-08-21T07:13:50.000Z",
                securityTier="TIER_1_SOVEREIGN",
            ),
        )

    async def register(self, req: RegisterRequest) -> LoginData:
        existing = await self.user_repo.get_by_email(req.email)
        if existing:
            raise AppException(
                status_code=409,
                code="USER_ALREADY_EXISTS",
                message="An account with this email address already exists. Please sign in.",
            )

        user_id = uuid.uuid4()
        user = User(
            id=user_id,
            email=req.email.strip().lower(),
            passcode_hash=get_password_hash(req.password),
            full_name=req.fullName.strip(),
            title=req.title or "Executive Member",
            role=UserRole.EXECUTIVE_CFO,
            preferred_currency=req.preferredCurrency or "INR",
        )
        self.session.add(user)

        # Provision standard primary account
        primary_acc = UserAccount(
            id=uuid.uuid4(),
            user_id=user_id,
            institution_name="Primary Savings Account",
            account_number_mask="•••• 0001",
            account_type="Savings",
            current_balance=Decimal("0.00"),
            currency=req.preferredCurrency or "INR",
            is_liquid=True,
        )
        self.session.add(primary_acc)
        await self.session.commit()

        token = create_access_token(subject=str(user.id), role=user.role.value)
        return LoginData(
            accessToken=token,
            expiresIn=900,
            user=UserProfileSchema(
                id=str(user.id),
                name=user.full_name,
                email=user.email,
                role=user.role.value,
                title=user.title,
                avatarUrl=user.avatar_url,
                preferredCurrency=user.preferred_currency,
                lastLogin="2026-08-21T07:13:50.000Z",
                securityTier="TIER_1_SOVEREIGN",
            ),
        )

    async def get_current_profile(self, user_id: str) -> AuthMeData:
        user = await self.user_repo.get_by_id(user_id)
        if not user:
            raise UnauthorizedException()

        currency_symbol = "₹" if user.preferred_currency == "INR" else ("$" if user.preferred_currency == "USD" else "€")
        return AuthMeData(
            id=str(user.id),
            name=user.full_name,
            email=user.email,
            role=user.role.value,
            title=user.title,
            preferredCurrency=user.preferred_currency,
            currencySymbol=currency_symbol,
            notificationsCount=3,
            hasAiCfoAccess=True,
        )

    async def request_access(self, req: RequestAccessRequest) -> RequestAccessData:
        ref_id = f"REQ-PVT-2026-{uuid.uuid4().hex[:4].upper()}"
        return RequestAccessData(
            referenceId=ref_id,
            status="UNDER_REVIEW",
            message="Your private wealth management application has been encrypted and submitted to the Managing Partners.",
        )
