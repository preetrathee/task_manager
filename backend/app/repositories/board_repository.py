from typing import List, Optional

from beanie import PydanticObjectId

from app.models.board import Board
from app.models.board_column import BoardColumn


class BoardRepository:
    async def get_by_id(self, board_id: PydanticObjectId) -> Optional[Board]:
        return await Board.get(board_id)

    async def list_by_project(self, project_id: PydanticObjectId) -> List[Board]:
        return await Board.find(Board.project_id == project_id).to_list()

    async def create(self, board: Board) -> Board:
        await board.insert()
        return board

    async def update(self, board: Board) -> Board:
        await board.save()
        return board

    async def create_columns(self, columns: List[BoardColumn]) -> List[BoardColumn]:
        if not columns:
            return []
        await BoardColumn.insert_many(columns)
        return columns

    async def list_columns(self, board_id: PydanticObjectId) -> List[BoardColumn]:
        return await BoardColumn.find(BoardColumn.board_id == board_id).sort("+position").to_list()
