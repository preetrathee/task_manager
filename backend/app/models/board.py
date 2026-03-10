from enum import Enum
from typing import List, Optional

from beanie import Indexed, PydanticObjectId
from pydantic import Field

from app.models.base import BaseDocument


class BoardType(str, Enum):
    kanban = "kanban"
    scrum = "scrum"


class Board(BaseDocument):
    project_id: PydanticObjectId
    name: str
    type: BoardType = BoardType.kanban
    column_order: List[PydanticObjectId] = Field(default_factory=list)
    settings: Optional[dict] = None

    class Settings:
        name = "boards"
        indexes = [
            "project_id",
            ["project_id", "type"],
        ]
