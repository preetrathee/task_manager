from typing import List, Optional

from beanie import PydanticObjectId

from app.models.project import Project
from app.repositories.project_repository import ProjectRepository
from app.schemas.project import ProjectCreate, ProjectUpdate


class ProjectService:
    def __init__(self, repository: Optional[ProjectRepository] = None) -> None:
        self.repository = repository or ProjectRepository()

    async def create(self, lead_id: PydanticObjectId, data: ProjectCreate) -> Project:
        project = Project(
            workspace_id=data.workspace_id,
            key=data.key,
            name=data.name,
            description=data.description,
            lead_id=lead_id,
        )
        return await self.repository.create(project)

    async def list_by_workspace(self, workspace_id: PydanticObjectId) -> List[Project]:
        return await self.repository.list_by_workspace(workspace_id)

    async def update(self, project: Project, data: ProjectUpdate) -> Project:
        updates = data.model_dump(exclude_unset=True)
        for field, value in updates.items():
            setattr(project, field, value)
        return await self.repository.update(project)
