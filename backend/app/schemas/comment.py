from datetime import datetime
from typing import List, Optional

from beanie import PydanticObjectId
from pydantic import BaseModel, Field


class CommentCreate(BaseModel):
    body: str = Field(..., min_length=1, max_length=5000)
    mentions: List[PydanticObjectId] = Field(default_factory=list)


class CommentOut(BaseModel):
    id: PydanticObjectId = Field(..., alias="_id")
    issue_id: PydanticObjectId
    author_id: PydanticObjectId
    body: str
    mentions: List[PydanticObjectId]
    created_at: datetime
    updated_at: datetime
    edited_at: Optional[datetime] = None

    class Config:
        populate_by_name = True
