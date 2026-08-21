from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.notification import Notification
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.notification import NotificationResponse

router = APIRouter(prefix="/notifications", tags=["Notifications & Alerts"])


@router.get("", response_model=ApiResponse[List[NotificationResponse]], status_code=status.HTTP_200_OK)
async def list_notifications(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[NotificationResponse]]:
    """Retrieves all notifications for the executive."""
    result = await db.execute(
        select(Notification)
        .where(Notification.user_id == current_user.id)
        .order_by(Notification.created_at.desc())
    )
    notifications = result.scalars().all()
    return ApiResponse(
        data=[
            NotificationResponse(
                id=str(n.id),
                user_id=str(n.user_id),
                title=n.title,
                message=n.message,
                type=n.type,
                priority=n.priority,
                is_read=n.is_read,
                action_url=n.action_url,
                payload=n.payload,
                created_at=n.created_at,
            )
            for n in notifications
        ]
    )
