from fastapi import APIRouter, Depends, HTTPException, status

from beanie import PydanticObjectId

from app.api.deps import get_current_active_user
from app.models.user import User
from app.repositories.issue_repository import IssueRepository
from app.repositories.project_repository import ProjectRepository
from app.repositories.workspace_repository import WorkspaceRepository
from app.schemas.comment import CommentCreate, CommentOut
from app.schemas.common import APIResponse, Page, PageMeta
from app.services.comment_service import CommentService
from app.websockets.manager import manager
from app.utils.pagination import get_skip_limit

router = APIRouter(prefix="/comments")


@router.get("", response_model=APIResponse[Page[CommentOut]])
async def list_comments(
    issue_id: PydanticObjectId,
    page: int = 1,
    size: int = 20,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[Page[CommentOut]]:
    issue = await IssueRepository().get_by_id(issue_id)
    if issue is None:
        raise HTTPException(status_code=404, detail="Issue not found")

    project = await ProjectRepository().get_by_id(issue.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    skip, limit = get_skip_limit(page, size)
    service = CommentService()
    comments = await service.list_by_issue(issue_id, skip, limit)
    total = await service.count_by_issue(issue_id)
    page_data = Page(
        items=[CommentOut.model_validate(comment) for comment in comments],
        meta=PageMeta(page=page, size=limit, total=total),
    )
    return APIResponse(data=page_data)


@router.post("", response_model=APIResponse[CommentOut], status_code=status.HTTP_201_CREATED)
async def create_comment(
    issue_id: PydanticObjectId,
    payload: CommentCreate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[CommentOut]:
    issue = await IssueRepository().get_by_id(issue_id)
    if issue is None:
        raise HTTPException(status_code=404, detail="Issue not found")

    project = await ProjectRepository().get_by_id(issue.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    comment = await CommentService().create(issue_id, current_user.id, payload)
    comment_out = CommentOut.model_validate(comment)
    await manager.broadcast_project(
        str(project.id),
        {
            "type": "comment.created",
            "project_id": str(project.id),
            "issue_id": str(issue_id),
            "comment": comment_out.model_dump(by_alias=True),
        },
    )
    return APIResponse(data=comment_out)
