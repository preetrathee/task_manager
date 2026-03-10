from datetime import datetime
from typing import List, Optional

from beanie import Indexed, PydanticObjectId
from pydantic import Field

from app.models.base import BaseDocument


class IssueComment(BaseDocument):
    issue_id: PydanticObjectId
    author_id: PydanticObjectId
    body: str
    mentions: List[PydanticObjectId] = Field(default_factory=list)
    edited_at: Optional[datetime] = None

    class Settings:
        name = "issue_comments"
        indexes = [
            ["issue_id", "created_at"],
            "author_id",
        ]
