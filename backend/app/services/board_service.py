from typing import List, Optional

from beanie import PydanticObjectId

from app.models.board import Board
from app.models.board_column import BoardColumn
from app.repositories.board_repository import BoardRepository
from app.schemas.board import BoardCreate, BoardUpdate


class BoardService:
    def __init__(self, repository: Optional[BoardRepository] = None) -> None:
        self.repository = repository or BoardRepository()

    async def create(self, data: BoardCreate) -> Board:
        board = Board(project_id=data.project_id, name=data.name, type=data.type)
        board = await self.repository.create(board)

        columns = [
            BoardColumn(
                board_id=board.id,
                name=column.name,
                status=column.status,
                position=column.position,
                wip_limit=column.wip_limit,
            )
            for column in data.columns
        ]
        columns = await self.repository.create_columns(columns)
        board.column_order = [column.id for column in columns]
        return await self.repository.update(board)

    async def list_by_project(self, project_id: PydanticObjectId) -> List[Board]:
        return await self.repository.list_by_project(project_id)

    async def get_columns(self, board_id: PydanticObjectId) -> List[BoardColumn]:
        return await self.repository.list_columns(board_id)

    async def update(self, board: Board, data: BoardUpdate) -> Board:
        updates = data.model_dump(exclude_unset=True)
        for field, value in updates.items():
            setattr(board, field, value)
        return await self.repository.update(board)
