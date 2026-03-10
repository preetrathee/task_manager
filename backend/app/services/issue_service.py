from typing import List, Optional

from beanie import PydanticObjectId

from app.models.issue import Issue, IssuePriority, IssueStatus, IssueType
from app.models.project import Project
from app.repositories.issue_repository import IssueRepository
from app.schemas.issue import IssueCreate, IssueUpdate


class IssueService:
    def __init__(self, repository: Optional[IssueRepository] = None) -> None:
        self.repository = repository or IssueRepository()

    async def create(self, reporter_id: PydanticObjectId, project: Project, data: IssueCreate) -> Issue:
        issue_number = await self.repository.get_next_issue_number(project.id)
        issue_key = f"{project.key}-{issue_number}"
        issue = Issue(
            project_id=project.id,
            board_id=data.board_id,
            issue_key=issue_key,
            title=data.title,
            description=data.description,
            type=data.type,
            priority=data.priority,
            status=data.status,
            assignee_id=data.assignee_id,
            reporter_id=reporter_id,
            labels=data.labels,
            due_date=data.due_date,
            story_points=data.story_points,
            sprint_id=data.sprint_id,
            epic_id=data.epic_id,
            subtask_ids=data.subtask_ids,
            watcher_ids=data.watcher_ids,
            custom_fields=data.custom_fields,
            time_tracking=data.time_tracking,
        )
        return await self.repository.create(issue)

    async def list_by_project(
        self,
        project_id: PydanticObjectId,
        status: Optional[IssueStatus] = None,
        assignee_id: Optional[PydanticObjectId] = None,
        sprint_id: Optional[PydanticObjectId] = None,
        issue_type: Optional[IssueType] = None,
        priority: Optional[IssuePriority] = None,
        skip: int = 0,
        limit: int = 50,
    ) -> List[Issue]:
        return await self.repository.list_by_project(
            project_id=project_id,
            status=status,
            assignee_id=assignee_id,
            sprint_id=sprint_id,
            issue_type=issue_type,
            priority=priority,
            skip=skip,
            limit=limit,
        )

    async def count_by_project(
        self,
        project_id: PydanticObjectId,
        status: Optional[IssueStatus] = None,
        assignee_id: Optional[PydanticObjectId] = None,
        sprint_id: Optional[PydanticObjectId] = None,
        issue_type: Optional[IssueType] = None,
        priority: Optional[IssuePriority] = None,
    ) -> int:
        return await self.repository.count_by_project(
            project_id=project_id,
            status=status,
            assignee_id=assignee_id,
            sprint_id=sprint_id,
            issue_type=issue_type,
            priority=priority,
        )

    async def update(self, issue: Issue, data: IssueUpdate) -> Issue:
        updates = data.model_dump(exclude_unset=True)
        for field, value in updates.items():
            setattr(issue, field, value)
        return await self.repository.update(issue)
