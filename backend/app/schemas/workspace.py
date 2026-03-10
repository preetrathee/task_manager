from typing import Optional

from beanie import PydanticObjectId
from pydantic import BaseModel, Field


class WorkspaceCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    slug: str = Field(..., min_length=2, max_length=50)


class WorkspaceUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    slug: Optional[str] = Field(None, min_length=2, max_length=50)


class WorkspaceOut(BaseModel):
    id: PydanticObjectId = Field(..., alias="_id")
    name: str
    slug: str
    owner_id: PydanticObjectId

    class Config:
        populate_by_name = True
