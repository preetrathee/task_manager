from datetime import datetime
from typing import Optional

from beanie import PydanticObjectId
from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=32)
    name: str = Field(..., min_length=2, max_length=100)
    password: str = Field(..., min_length=8, max_length=128)


class UserUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    avatar_url: Optional[str] = None
    is_active: Optional[bool] = None


class UserOut(BaseModel):
    id: PydanticObjectId = Field(..., alias="_id")
    email: EmailStr
    username: str
    name: str
    avatar_url: Optional[str] = None
    is_active: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        populate_by_name = True
