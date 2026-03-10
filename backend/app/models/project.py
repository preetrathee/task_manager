from typing import Optional

from beanie import Indexed, PydanticObjectId
from pydantic import Field

from app.models.base import BaseDocument


class Project(BaseDocument):
    workspace_id: PydanticObjectId
    key: Indexed(str)
    name: str
    description: Optional[str] = None
    lead_id: PydanticObjectId

    class Settings:
        name = "projects"
        indexes = [
            "workspace_id",
            ["workspace_id", "key"],
            "lead_id",
        ]
