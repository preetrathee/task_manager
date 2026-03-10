from typing import List, Optional

from beanie import PydanticObjectId

from app.models.issue_comment import IssueComment
from app.repositories.comment_repository import CommentRepository
from app.schemas.comment import CommentCreate


class CommentService:
    def __init__(self, repository: Optional[CommentRepository] = None) -> None:
        self.repository = repository or CommentRepository()

    async def create(self, issue_id: PydanticObjectId, author_id: PydanticObjectId, data: CommentCreate) -> IssueComment:
        comment = IssueComment(issue_id=issue_id, author_id=author_id, body=data.body, mentions=data.mentions)
        return await self.repository.create(comment)

    async def list_by_issue(self, issue_id: PydanticObjectId, skip: int, limit: int) -> List[IssueComment]:
        return await self.repository.list_by_issue(issue_id, skip, limit)

    async def count_by_issue(self, issue_id: PydanticObjectId) -> int:
        return await self.repository.count_by_issue(issue_id)
