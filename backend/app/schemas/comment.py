from datetime import datetime
from typing import List, Optional

from beanie import PydanticObjectId
from pydantic import BaseModel, ConfigDict, Field


class CommentCreate(BaseModel):
    body: str = Field(..., min_length=1, max_length=5000)
    mentions: List[PydanticObjectId] = Field(default_factory=list)


class CommentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: PydanticObjectId = Field(..., alias="_id")
    issue_id: PydanticObjectId
    author_id: PydanticObjectId
    body: str
    mentions: List[PydanticObjectId]
    created_at: datetime
    updated_at: datetime
    edited_at: Optional[datetime] = None
