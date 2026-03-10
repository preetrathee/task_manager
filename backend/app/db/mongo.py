from typing import Optional

from beanie import init_beanie
from motor.motor_asyncio import AsyncIOMotorClient

from app.core.config import get_settings
from app.models.board import Board
from app.models.board_column import BoardColumn
from app.models.issue import Issue
from app.models.issue_comment import IssueComment
from app.models.issue_counter import IssueCounter
from app.models.project import Project
from app.models.role import Role
from app.models.user import User
from app.models.workspace import Workspace

_client: Optional[AsyncIOMotorClient] = None


async def init_db() -> None:
    global _client
    settings = get_settings()
    _client = AsyncIOMotorClient(settings.mongo_uri)
    await init_beanie(
        database=_client[settings.mongo_db],
        document_models=[
            User,
            Role,
            Workspace,
            Project,
            Board,
            BoardColumn,
            IssueCounter,
            Issue,
            IssueComment,
        ],
    )


def get_client() -> AsyncIOMotorClient:
    if _client is None:
        raise RuntimeError("Database client not initialized")
    return _client
