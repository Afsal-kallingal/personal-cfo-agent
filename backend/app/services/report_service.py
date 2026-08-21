import uuid
from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.report import Report
from app.schemas.report import ReportCreate


class ReportService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_reports(self, user_id: uuid.UUID) -> List[Report]:
        result = await self.session.execute(
            select(Report).where(Report.user_id == user_id).order_by(Report.created_at.desc())
        )
        return list(result.scalars().all())

    async def create_report(self, user_id: uuid.UUID, data: ReportCreate) -> Report:
        report = Report(
            user_id=user_id,
            title=data.title,
            report_type=data.report_type,
            period=data.period,
            summary_text=data.summary_text,
            report_data=data.report_data,
        )
        self.session.add(report)
        await self.session.commit()
        await self.session.refresh(report)
        return report
