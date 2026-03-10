from typing import List

from beanie import Indexed
from pydantic import Field

from app.models.base import BaseDocument


class Role(BaseDocument):
    name: Indexed(str, unique=True)
    scope: str = Field(..., pattern="^(global|workspace|project)$")
    permissions: List[str] = Field(default_factory=list)

    class Settings:
        name = "roles"
        indexes = ["name", "scope"]
