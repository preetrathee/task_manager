from typing import List, Optional

from beanie import PydanticObjectId

from app.models.workspace import Workspace
from app.repositories.workspace_repository import WorkspaceRepository
from app.schemas.workspace import WorkspaceCreate, WorkspaceUpdate


class WorkspaceService:
    def __init__(self, repository: Optional[WorkspaceRepository] = None) -> None:
        self.repository = repository or WorkspaceRepository()

    async def create(self, owner_id: PydanticObjectId, data: WorkspaceCreate) -> Workspace:
        workspace = Workspace(name=data.name, slug=data.slug, owner_id=owner_id)
        return await self.repository.create(workspace)

    async def list_for_owner(self, owner_id: PydanticObjectId) -> List[Workspace]:
        return await self.repository.list_by_owner(owner_id)

    async def update(self, workspace: Workspace, data: WorkspaceUpdate) -> Workspace:
        updates = data.model_dump(exclude_unset=True)
        for field, value in updates.items():
            setattr(workspace, field, value)
        return await self.repository.update(workspace)
