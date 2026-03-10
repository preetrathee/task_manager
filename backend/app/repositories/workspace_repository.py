from typing import List, Optional

from beanie import PydanticObjectId

from app.models.workspace import Workspace


class WorkspaceRepository:
    async def get_by_id(self, workspace_id: PydanticObjectId) -> Optional[Workspace]:
        return await Workspace.get(workspace_id)

    async def list_by_owner(self, owner_id: PydanticObjectId) -> List[Workspace]:
        return await Workspace.find(Workspace.owner_id == owner_id).to_list()

    async def create(self, workspace: Workspace) -> Workspace:
        await workspace.insert()
        return workspace

    async def update(self, workspace: Workspace) -> Workspace:
        await workspace.save()
        return workspace
