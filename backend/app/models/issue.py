from datetime import date
from enum import Enum
from typing import Dict, List, Optional

from beanie import Indexed, PydanticObjectId
from pydantic import BaseModel, Field

from app.models.base import BaseDocument


class IssueType(str, Enum):
    epic = "Epic"
    story = "Story"
    task = "Task"
    bug = "Bug"
    subtask = "Sub-task"


class IssuePriority(str, Enum):
    lowest = "Lowest"
    low = "Low"
    medium = "Medium"
    high = "High"
    highest = "Highest"


class IssueStatus(str, Enum):
    todo = "To Do"
    in_progress = "In Progress"
    in_review = "In Review"
    qa = "QA"
    done = "Done"
    blocked = "Blocked"


class TimeTracking(BaseModel):
    estimate_minutes: Optional[int] = None
    spent_minutes: Optional[int] = None


class Issue(BaseDocument):
    project_id: PydanticObjectId
    board_id: Optional[PydanticObjectId] = None
    issue_key: Indexed(str)
    title: str
    description: Optional[str] = None
    type: IssueType
    priority: IssuePriority
    status: IssueStatus
    assignee_id: Optional[PydanticObjectId] = None
    reporter_id: PydanticObjectId
    labels: List[str] = Field(default_factory=list)
    due_date: Optional[date] = None
    story_points: Optional[int] = None
    sprint_id: Optional[PydanticObjectId] = None
    epic_id: Optional[PydanticObjectId] = None
    subtask_ids: List[PydanticObjectId] = Field(default_factory=list)
    watcher_ids: List[PydanticObjectId] = Field(default_factory=list)
    custom_fields: List[Dict[str, str]] = Field(default_factory=list)
    time_tracking: TimeTracking = Field(default_factory=TimeTracking)

    class Settings:
        name = "issues"
        indexes = [
            ["project_id", "issue_key"],
            ["project_id", "status"],
            ["project_id", "sprint_id"],
            ["project_id", "assignee_id"],
            ["project_id", "priority"],
            ["project_id", "type"],
            "labels",
            ["board_id", "status"],
        ]
