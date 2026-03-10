from beanie import Indexed, PydanticObjectId
from pydantic import Field

from app.models.base import BaseDocument


class Workspace(BaseDocument):
    name: str
    slug: Indexed(str, unique=True)
    owner_id: PydanticObjectId

    class Settings:
        name = "workspaces"
        indexes = ["slug", "owner_id"]
