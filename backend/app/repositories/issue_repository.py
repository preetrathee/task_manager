from typing import List, Optional

from beanie import PydanticObjectId

from pymongo import ReturnDocument

from app.core.config import get_settings
from app.db.mongo import get_client
from app.models.issue import Issue, IssuePriority, IssueStatus, IssueType
from app.models.issue_counter import IssueCounter


class IssueRepository:
    async def get_by_id(self, issue_id: PydanticObjectId) -> Optional[Issue]:
        return await Issue.get(issue_id)

    async def create(self, issue: Issue) -> Issue:
        await issue.insert()
        return issue

    async def update(self, issue: Issue) -> Issue:
        await issue.save()
        return issue

    async def list_by_project(
        self,
        project_id: PydanticObjectId,
        status: Optional[IssueStatus] = None,
        assignee_id: Optional[PydanticObjectId] = None,
        sprint_id: Optional[PydanticObjectId] = None,
        issue_type: Optional[IssueType] = None,
        priority: Optional[IssuePriority] = None,
        skip: int = 0,
        limit: int = 50,
    ) -> List[Issue]:
        query = [Issue.project_id == project_id]
        if status:
            query.append(Issue.status == status)
        if assignee_id:
            query.append(Issue.assignee_id == assignee_id)
        if sprint_id:
            query.append(Issue.sprint_id == sprint_id)
        if issue_type:
            query.append(Issue.type == issue_type)
        if priority:
            query.append(Issue.priority == priority)

        return await Issue.find(*query).sort("-updated_at").skip(skip).limit(limit).to_list()

    async def count_by_project(
        self,
        project_id: PydanticObjectId,
        status: Optional[IssueStatus] = None,
        assignee_id: Optional[PydanticObjectId] = None,
        sprint_id: Optional[PydanticObjectId] = None,
        issue_type: Optional[IssueType] = None,
        priority: Optional[IssuePriority] = None,
    ) -> int:
        query = [Issue.project_id == project_id]
        if status:
            query.append(Issue.status == status)
        if assignee_id:
            query.append(Issue.assignee_id == assignee_id)
        if sprint_id:
            query.append(Issue.sprint_id == sprint_id)
        if issue_type:
            query.append(Issue.type == issue_type)
        if priority:
            query.append(Issue.priority == priority)
        return await Issue.find(*query).count()

    async def get_next_issue_number(self, project_id: PydanticObjectId) -> int:
        client = get_client()
        settings = get_settings()
        collection = client[settings.mongo_db][IssueCounter.Settings.name]
        result = await collection.find_one_and_update(
            {"project_id": project_id},
            {"$inc": {"seq": 1}},
            upsert=True,
            return_document=ReturnDocument.AFTER,
        )
        if result and "seq" in result:
            return int(result["seq"])
        return 1
