from beanie import Indexed, PydanticObjectId

from app.models.base import BaseDocument


class IssueCounter(BaseDocument):
    project_id: Indexed(PydanticObjectId, unique=True)
    seq: int = 0

    class Settings:
        name = "issue_counters"
        indexes = ["project_id"]
