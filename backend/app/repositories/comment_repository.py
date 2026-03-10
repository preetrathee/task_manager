from typing import List

from beanie import PydanticObjectId

from app.models.issue_comment import IssueComment


class CommentRepository:
    async def list_by_issue(self, issue_id: PydanticObjectId, skip: int, limit: int) -> List[IssueComment]:
        return (
            await IssueComment.find(IssueComment.issue_id == issue_id)
            .sort("+created_at")
            .skip(skip)
            .limit(limit)
            .to_list()
        )

    async def count_by_issue(self, issue_id: PydanticObjectId) -> int:
        return await IssueComment.find(IssueComment.issue_id == issue_id).count()

    async def create(self, comment: IssueComment) -> IssueComment:
        await comment.insert()
        return comment
