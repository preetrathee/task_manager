from datetime import date, datetime
from typing import Dict, List, Optional

from beanie import PydanticObjectId
from pydantic import BaseModel, ConfigDict, Field

from app.models.issue import IssuePriority, IssueStatus, IssueType, TimeTracking


class IssueCreate(BaseModel):
    project_id: PydanticObjectId
    board_id: Optional[PydanticObjectId] = None
    title: str = Field(..., min_length=2, max_length=200)
    description: Optional[str] = None
    type: IssueType
    priority: IssuePriority = IssuePriority.medium
    status: IssueStatus = IssueStatus.todo
    assignee_id: Optional[PydanticObjectId] = None
    labels: List[str] = Field(default_factory=list)
    due_date: Optional[date] = None
    story_points: Optional[int] = None
    sprint_id: Optional[PydanticObjectId] = None
    epic_id: Optional[PydanticObjectId] = None
    subtask_ids: List[PydanticObjectId] = Field(default_factory=list)
    watcher_ids: List[PydanticObjectId] = Field(default_factory=list)
    custom_fields: List[Dict[str, str]] = Field(default_factory=list)
    time_tracking: TimeTracking = Field(default_factory=TimeTracking)


class IssueUpdate(BaseModel):
    board_id: Optional[PydanticObjectId] = None
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    description: Optional[str] = None
    type: Optional[IssueType] = None
    priority: Optional[IssuePriority] = None
    status: Optional[IssueStatus] = None
    assignee_id: Optional[PydanticObjectId] = None
    labels: Optional[List[str]] = None
    due_date: Optional[date] = None
    story_points: Optional[int] = None
    sprint_id: Optional[PydanticObjectId] = None
    epic_id: Optional[PydanticObjectId] = None
    subtask_ids: Optional[List[PydanticObjectId]] = None
    watcher_ids: Optional[List[PydanticObjectId]] = None
    custom_fields: Optional[List[Dict[str, str]]] = None
    time_tracking: Optional[TimeTracking] = None


class IssueOut(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: PydanticObjectId = Field(..., alias="_id")
    project_id: PydanticObjectId
    board_id: Optional[PydanticObjectId] = None
    issue_key: str
    title: str
    description: Optional[str] = None
    type: IssueType
    priority: IssuePriority
    status: IssueStatus
    assignee_id: Optional[PydanticObjectId] = None
    reporter_id: PydanticObjectId
    labels: List[str]
    due_date: Optional[date] = None
    story_points: Optional[int] = None
    sprint_id: Optional[PydanticObjectId] = None
    epic_id: Optional[PydanticObjectId] = None
    subtask_ids: List[PydanticObjectId]
    watcher_ids: List[PydanticObjectId]
    custom_fields: List[Dict[str, str]]
    time_tracking: TimeTracking
    created_at: datetime
    updated_at: datetime
