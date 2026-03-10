from fastapi import APIRouter, Depends, HTTPException, status

from beanie import PydanticObjectId

from app.api.deps import get_current_active_user
from app.models.user import User
from app.repositories.project_repository import ProjectRepository
from app.repositories.workspace_repository import WorkspaceRepository
from app.schemas.common import APIResponse
from app.schemas.project import ProjectCreate, ProjectOut, ProjectUpdate
from app.services.project_service import ProjectService

router = APIRouter(prefix="/projects")


@router.get("", response_model=APIResponse[list[ProjectOut]])
async def list_projects(
    workspace_id: PydanticObjectId,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[list[ProjectOut]]:
    workspace = await WorkspaceRepository().get_by_id(workspace_id)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    if workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    projects = await ProjectService().list_by_workspace(workspace_id)
    return APIResponse(data=[ProjectOut.model_validate(p) for p in projects])


@router.post("", response_model=APIResponse[ProjectOut], status_code=status.HTTP_201_CREATED)
async def create_project(
    payload: ProjectCreate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[ProjectOut]:
    workspace = await WorkspaceRepository().get_by_id(payload.workspace_id)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    if workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    existing_key = await ProjectRepository().get_by_key(payload.workspace_id, payload.key)
    if existing_key:
        raise HTTPException(status_code=409, detail="Project key already exists")

    project = await ProjectService().create(current_user.id, payload)
    return APIResponse(data=ProjectOut.model_validate(project))


@router.get("/{project_id}", response_model=APIResponse[ProjectOut])
async def get_project(
    project_id: PydanticObjectId,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[ProjectOut]:
    project = await ProjectRepository().get_by_id(project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    return APIResponse(data=ProjectOut.model_validate(project))


@router.patch("/{project_id}", response_model=APIResponse[ProjectOut])
async def update_project(
    project_id: PydanticObjectId,
    payload: ProjectUpdate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[ProjectOut]:
    project = await ProjectRepository().get_by_id(project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    project = await ProjectService().update(project, payload)
    return APIResponse(data=ProjectOut.model_validate(project))
