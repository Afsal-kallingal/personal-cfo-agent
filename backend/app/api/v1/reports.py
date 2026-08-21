from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.common import ApiResponse
from app.schemas.report import ReportCreate, ReportResponse
from app.services.report_service import ReportService

router = APIRouter(prefix="/reports", tags=["Reports & Financial Statements"])


@router.get("", response_model=ApiResponse[List[ReportResponse]], status_code=status.HTTP_200_OK)
async def list_reports(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[List[ReportResponse]]:
    """Retrieves generated executive reports, tax audit summaries, and statements."""
    service = ReportService(db)
    reports = await service.list_reports(current_user.id)
    return ApiResponse(
        data=[
            ReportResponse(
                id=str(r.id),
                user_id=str(r.user_id),
                title=r.title,
                report_type=r.report_type,
                period=r.period,
                summary_text=r.summary_text,
                report_data=r.report_data,
                file_url=r.file_url,
                created_at=r.created_at,
            )
            for r in reports
        ]
    )


@router.post("", response_model=ApiResponse[ReportResponse], status_code=status.HTTP_201_CREATED)
async def create_report(
    req: ReportCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> ApiResponse[ReportResponse]:
    """Generates a new executive statement or report snapshot."""
    service = ReportService(db)
    r = await service.create_report(current_user.id, req)
    return ApiResponse(
        statusCode=201,
        data=ReportResponse(
            id=str(r.id),
            user_id=str(r.user_id),
            title=r.title,
            report_type=r.report_type,
            period=r.period,
            summary_text=r.summary_text,
            report_data=r.report_data,
            file_url=r.file_url,
            created_at=r.created_at,
        ),
    )
