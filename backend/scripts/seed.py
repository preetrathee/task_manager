import asyncio
from datetime import date

from beanie import PydanticObjectId

from app.core.security import get_password_hash
from app.db.mongo import init_db
from app.models.board import Board, BoardType
from app.models.board_column import BoardColumn
from app.models.issue import Issue, IssuePriority, IssueStatus, IssueType
from app.models.issue_counter import IssueCounter
from app.models.project import Project
from app.models.user import User
from app.models.workspace import Workspace


async def seed() -> None:
    await init_db()

    user = await User.find_one(User.email == "admin@proofhub.dev")
    if not user:
        user = User(
            email="admin@proofhub.dev",
            username="admin",
            name="ProofHub Admin",
            password_hash=get_password_hash("password123"),
        )
        await user.insert()

    workspace = await Workspace.find_one(Workspace.slug == "aurora-labs")
    if not workspace:
        workspace = Workspace(name="Aurora Labs", slug="aurora-labs", owner_id=user.id)
        await workspace.insert()

    project = await Project.find_one(Project.workspace_id == workspace.id, Project.key == "PH")
    if not project:
        project = Project(
            workspace_id=workspace.id,
            key="PH",
            name="ProofHub Core",
            description="Platform foundations and shared infrastructure.",
            lead_id=user.id,
        )
        await project.insert()

    board = await Board.find_one(Board.project_id == project.id)
    if not board:
        board = Board(project_id=project.id, name="Product Delivery", type=BoardType.kanban)
        await board.insert()

        columns = [
            BoardColumn(board_id=board.id, name="To Do", status="To Do", position=0),
            BoardColumn(board_id=board.id, name="In Progress", status="In Progress", position=1),
            BoardColumn(board_id=board.id, name="In Review", status="In Review", position=2),
            BoardColumn(board_id=board.id, name="Done", status="Done", position=3),
        ]
        await BoardColumn.insert_many(columns)
        board.column_order = [column.id for column in columns]
        await board.save()

    existing_issue = await Issue.find_one(Issue.project_id == project.id)
    if not existing_issue:
        issues = [
            Issue(
                project_id=project.id,
                board_id=board.id,
                issue_key="PH-101",
                title="Workspace onboarding flow",
                description="Design the multi-step onboarding experience.",
                type=IssueType.story,
                priority=IssuePriority.high,
                status=IssueStatus.in_progress,
                reporter_id=user.id,
                assignee_id=user.id,
                labels=["onboarding", "ux"],
                due_date=date.today(),
                story_points=8,
            ),
            Issue(
                project_id=project.id,
                board_id=board.id,
                issue_key="PH-102",
                title="Realtime issue updates",
                description="Add websocket events for issue changes.",
                type=IssueType.task,
                priority=IssuePriority.medium,
                status=IssueStatus.todo,
                reporter_id=user.id,
                labels=["realtime"],
                story_points=5,
            ),
        ]
        await Issue.insert_many(issues)
        counter = await IssueCounter.find_one(IssueCounter.project_id == project.id)
        if counter is None:
            counter = IssueCounter(project_id=project.id, seq=102)
            await counter.insert()
        else:
            counter.seq = max(counter.seq, 102)
            await counter.save()

    print("Seed complete")


if __name__ == "__main__":
    asyncio.run(seed())
