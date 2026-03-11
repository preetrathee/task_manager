from datetime import datetime
from typing import Optional

from beanie import PydanticObjectId
from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    workspace_id: PydanticObjectId
    key: str = Field(..., min_length=2, max_length=10, pattern="^[A-Z][A-Z0-9]+$")
    name: str = Field(..., min_length=2, max_length=120)
    description: Optional[str] = None


class ProjectUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    description: Optional[str] = None
    lead_id: Optional[PydanticObjectId] = None


class ProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: PydanticObjectId = Field(..., alias="_id")
    workspace_id: PydanticObjectId
    key: str
    name: str
    description: Optional[str] = None
    lead_id: PydanticObjectId
    created_at: datetime
    updated_at: datetime
