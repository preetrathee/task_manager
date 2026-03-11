from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status

from beanie import PydanticObjectId

from app.api.deps import get_current_active_user
from app.models.issue import IssuePriority, IssueStatus, IssueType
from app.models.user import User
from app.repositories.issue_repository import IssueRepository
from app.repositories.project_repository import ProjectRepository
from app.repositories.user_repository import UserRepository
from app.repositories.workspace_repository import WorkspaceRepository
from app.schemas.common import APIResponse, Page, PageMeta
from app.schemas.issue import IssueCreate, IssueOut, IssueUpdate
from app.services.issue_service import IssueService
from app.utils.email import format_issue_notification, send_email
from app.websockets.manager import manager
from app.utils.pagination import get_skip_limit

router = APIRouter(prefix="/issues")


@router.get("", response_model=APIResponse[Page[IssueOut]])
async def list_issues(
    project_id: PydanticObjectId,
    status: Optional[IssueStatus] = None,
    assignee_id: Optional[PydanticObjectId] = None,
    sprint_id: Optional[PydanticObjectId] = None,
    issue_type: Optional[IssueType] = None,
    priority: Optional[IssuePriority] = None,
    page: int = 1,
    size: int = 20,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[Page[IssueOut]]:
    project = await ProjectRepository().get_by_id(project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    skip, limit = get_skip_limit(page, size)
    service = IssueService()
    issues = await service.list_by_project(
        project_id=project_id,
        status=status,
        assignee_id=assignee_id,
        sprint_id=sprint_id,
        issue_type=issue_type,
        priority=priority,
        skip=skip,
        limit=limit,
    )
    total = await service.count_by_project(
        project_id=project_id,
        status=status,
        assignee_id=assignee_id,
        sprint_id=sprint_id,
        issue_type=issue_type,
        priority=priority,
    )
    page_data = Page(
        items=[IssueOut.model_validate(issue) for issue in issues],
        meta=PageMeta(page=page, size=limit, total=total),
    )
    return APIResponse(data=page_data)


@router.post("", response_model=APIResponse[IssueOut], status_code=status.HTTP_201_CREATED)
async def create_issue(
    payload: IssueCreate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[IssueOut]:
    project = await ProjectRepository().get_by_id(payload.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    issue = await IssueService().create(current_user.id, project, payload)
    issue_out = IssueOut.model_validate(issue)
    if issue.assignee_id:
        assignee = await UserRepository().get_by_id(issue.assignee_id)
        if assignee:
            subject, body = format_issue_notification(
                issue.issue_key,
                issue.title,
                issue.status.value,
                "Assigned",
                description=issue.description,
                assignee_email=assignee.email,
                reporter_email=current_user.email,
            )
            await send_email(subject, body, [assignee.email])
    await manager.broadcast_project(
        str(project.id),
        {"type": "issue.created", "project_id": str(project.id), "issue": issue_out.model_dump(by_alias=True)},
    )
    return APIResponse(data=issue_out)


@router.get("/{issue_id}", response_model=APIResponse[IssueOut])
async def get_issue(
    issue_id: PydanticObjectId,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[IssueOut]:
    issue = await IssueRepository().get_by_id(issue_id)
    if issue is None:
        raise HTTPException(status_code=404, detail="Issue not found")

    project = await ProjectRepository().get_by_id(issue.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    return APIResponse(data=IssueOut.model_validate(issue))


@router.patch("/{issue_id}", response_model=APIResponse[IssueOut])
async def update_issue(
    issue_id: PydanticObjectId,
    payload: IssueUpdate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[IssueOut]:
    issue = await IssueRepository().get_by_id(issue_id)
    if issue is None:
        raise HTTPException(status_code=404, detail="Issue not found")

    project = await ProjectRepository().get_by_id(issue.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    previous_status = issue.status
    previous_assignee = issue.assignee_id
    issue = await IssueService().update(issue, payload)
    issue_out = IssueOut.model_validate(issue)
    if issue.assignee_id and issue.assignee_id != previous_assignee:
        assignee = await UserRepository().get_by_id(issue.assignee_id)
        if assignee:
            subject, body = format_issue_notification(
                issue.issue_key,
                issue.title,
                issue.status.value,
                "Assigned",
                description=issue.description,
                assignee_email=assignee.email,
                reporter_email=current_user.email,
            )
            await send_email(subject, body, [assignee.email])
    if issue.status != previous_status:
        recipients = []
        reporter = await UserRepository().get_by_id(issue.reporter_id)
        reporter_email = reporter.email if reporter else None
        if reporter_email:
            recipients.append(reporter_email)
        assignee = None
        if issue.assignee_id:
            assignee = await UserRepository().get_by_id(issue.assignee_id)
            if assignee:
                recipients.append(assignee.email)
        if recipients:
            subject, body = format_issue_notification(
                issue.issue_key,
                issue.title,
                issue.status.value,
                "Status updated",
                description=issue.description,
                assignee_email=assignee.email if issue.assignee_id and assignee else None,
                reporter_email=reporter_email,
            )
            await send_email(subject, body, recipients)
    await manager.broadcast_project(
        str(project.id),
        {"type": "issue.updated", "project_id": str(project.id), "issue": issue_out.model_dump(by_alias=True)},
    )
    return APIResponse(data=issue_out)
