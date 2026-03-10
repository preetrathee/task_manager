from beanie import Indexed, PydanticObjectId
from typing import Optional

from pydantic import Field

from app.models.base import BaseDocument


class BoardColumn(BaseDocument):
    board_id: PydanticObjectId
    name: str
    status: str
    position: int = Field(..., ge=0)
    wip_limit: Optional[int] = None

    class Settings:
        name = "board_columns"
        indexes = [
            ["board_id", "position"],
            ["board_id", "status"],
        ]
