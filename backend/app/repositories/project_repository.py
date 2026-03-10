from typing import List, Optional

from beanie import PydanticObjectId

from app.models.project import Project


class ProjectRepository:
    async def get_by_id(self, project_id: PydanticObjectId) -> Optional[Project]:
        return await Project.get(project_id)

    async def get_by_key(self, workspace_id: PydanticObjectId, key: str) -> Optional[Project]:
        return await Project.find_one(
            Project.workspace_id == workspace_id,
            Project.key == key,
        )

    async def list_by_workspace(self, workspace_id: PydanticObjectId) -> List[Project]:
        return await Project.find(Project.workspace_id == workspace_id).to_list()

    async def create(self, project: Project) -> Project:
        await project.insert()
        return project

    async def update(self, project: Project) -> Project:
        await project.save()
        return project
