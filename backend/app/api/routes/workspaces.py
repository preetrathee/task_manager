from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import get_current_active_user
from app.models.user import User
from beanie import PydanticObjectId

from app.repositories.workspace_repository import WorkspaceRepository
from app.schemas.common import APIResponse
from app.schemas.workspace import WorkspaceCreate, WorkspaceOut, WorkspaceUpdate
from app.services.workspace_service import WorkspaceService

router = APIRouter(prefix="/workspaces")


@router.get("", response_model=APIResponse[list[WorkspaceOut]])
async def list_workspaces(current_user: User = Depends(get_current_active_user)) -> APIResponse[list[WorkspaceOut]]:
    workspaces = await WorkspaceService().list_for_owner(current_user.id)
    return APIResponse(data=[WorkspaceOut.model_validate(w) for w in workspaces])


@router.post("", response_model=APIResponse[WorkspaceOut], status_code=status.HTTP_201_CREATED)
async def create_workspace(
    payload: WorkspaceCreate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[WorkspaceOut]:
    workspace = await WorkspaceService().create(current_user.id, payload)
    return APIResponse(data=WorkspaceOut.model_validate(workspace))


@router.get("/{workspace_id}", response_model=APIResponse[WorkspaceOut])
async def get_workspace(
    workspace_id: PydanticObjectId,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[WorkspaceOut]:
    workspace = await WorkspaceRepository().get_by_id(workspace_id)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    if workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    return APIResponse(data=WorkspaceOut.model_validate(workspace))


@router.patch("/{workspace_id}", response_model=APIResponse[WorkspaceOut])
async def update_workspace(
    workspace_id: PydanticObjectId,
    payload: WorkspaceUpdate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[WorkspaceOut]:
    workspace = await WorkspaceRepository().get_by_id(workspace_id)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    if workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    workspace = await WorkspaceService().update(workspace, payload)
    return APIResponse(data=WorkspaceOut.model_validate(workspace))
