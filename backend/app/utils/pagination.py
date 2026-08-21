import math
from typing import Sequence, TypeVar
from app.schemas.common import PaginationMetadata

T = TypeVar("T")


def build_pagination_metadata(
    total_records: int,
    page: int,
    limit: int,
) -> PaginationMetadata:
    """Calculates pagination envelope metadata."""
    total_pages = math.ceil(total_records / limit) if limit > 0 else 0
    return PaginationMetadata(
        page=page,
        limit=limit,
        totalRecords=total_records,
        totalPages=total_pages,
        hasNextPage=page < total_pages,
        hasPrevPage=page > 1,
    )
