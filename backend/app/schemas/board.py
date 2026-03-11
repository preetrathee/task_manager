from datetime import datetime
from typing import List, Optional

from beanie import PydanticObjectId
from pydantic import BaseModel, ConfigDict, Field

from app.models.board import BoardType


class BoardColumnCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=50)
    status: str = Field(..., min_length=1, max_length=40)
    position: int = Field(..., ge=0)
    wip_limit: Optional[int] = Field(None, ge=1)


class BoardCreate(BaseModel):
    project_id: PydanticObjectId
    name: str = Field(..., min_length=2, max_length=80)
    type: BoardType = BoardType.kanban
    columns: List[BoardColumnCreate] = Field(default_factory=list)


class BoardUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=80)
    column_order: Optional[List[PydanticObjectId]] = None
    settings: Optional[dict] = None


class BoardColumnOut(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: PydanticObjectId = Field(..., alias="_id")
    board_id: PydanticObjectId
    name: str
    status: str
    position: int
    wip_limit: Optional[int] = None
    created_at: datetime
    updated_at: datetime


class BoardOut(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: PydanticObjectId = Field(..., alias="_id")
    project_id: PydanticObjectId
    name: str
    type: BoardType
    column_order: List[PydanticObjectId]
    settings: Optional[dict] = None
    created_at: datetime
    updated_at: datetime
    columns: List[BoardColumnOut] = Field(default_factory=list)
