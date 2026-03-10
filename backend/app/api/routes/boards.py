from fastapi import APIRouter, Depends, HTTPException, status

from beanie import PydanticObjectId

from app.api.deps import get_current_active_user
from app.models.user import User
from app.repositories.board_repository import BoardRepository
from app.repositories.project_repository import ProjectRepository
from app.repositories.workspace_repository import WorkspaceRepository
from app.schemas.board import BoardCreate, BoardOut, BoardUpdate, BoardColumnOut
from app.schemas.common import APIResponse
from app.services.board_service import BoardService

router = APIRouter(prefix="/boards")


@router.get("", response_model=APIResponse[list[BoardOut]])
async def list_boards(
    project_id: PydanticObjectId,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[list[BoardOut]]:
    project = await ProjectRepository().get_by_id(project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    service = BoardService()
    boards = await service.list_by_project(project_id)
    response: list[BoardOut] = []
    for board in boards:
        columns = await service.get_columns(board.id)
        columns_out = [BoardColumnOut.model_validate(c) for c in columns]
        board_out = BoardOut.model_validate(board).model_copy(update={"columns": columns_out})
        response.append(board_out)
    return APIResponse(data=response)


@router.post("", response_model=APIResponse[BoardOut], status_code=status.HTTP_201_CREATED)
async def create_board(
    payload: BoardCreate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[BoardOut]:
    project = await ProjectRepository().get_by_id(payload.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    service = BoardService()
    board = await service.create(payload)
    columns = await service.get_columns(board.id)
    columns_out = [BoardColumnOut.model_validate(c) for c in columns]
    board_out = BoardOut.model_validate(board).model_copy(update={"columns": columns_out})
    return APIResponse(data=board_out)


@router.get("/{board_id}", response_model=APIResponse[BoardOut])
async def get_board(
    board_id: PydanticObjectId,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[BoardOut]:
    board = await BoardRepository().get_by_id(board_id)
    if board is None:
        raise HTTPException(status_code=404, detail="Board not found")

    project = await ProjectRepository().get_by_id(board.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    columns = await BoardService().get_columns(board.id)
    columns_out = [BoardColumnOut.model_validate(c) for c in columns]
    board_out = BoardOut.model_validate(board).model_copy(update={"columns": columns_out})
    return APIResponse(data=board_out)


@router.patch("/{board_id}", response_model=APIResponse[BoardOut])
async def update_board(
    board_id: PydanticObjectId,
    payload: BoardUpdate,
    current_user: User = Depends(get_current_active_user),
) -> APIResponse[BoardOut]:
    board = await BoardRepository().get_by_id(board_id)
    if board is None:
        raise HTTPException(status_code=404, detail="Board not found")

    project = await ProjectRepository().get_by_id(board.project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    workspace = await WorkspaceRepository().get_by_id(project.workspace_id)
    if workspace is None or workspace.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    board = await BoardService().update(board, payload)
    columns = await BoardService().get_columns(board.id)
    columns_out = [BoardColumnOut.model_validate(c) for c in columns]
    board_out = BoardOut.model_validate(board).model_copy(update={"columns": columns_out})
    return APIResponse(data=board_out)
