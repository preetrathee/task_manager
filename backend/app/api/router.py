from fastapi import APIRouter

from app.api.routes import auth, boards, comments, health, issues, projects, users, workspaces

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(auth.router, tags=["auth"])
api_router.include_router(workspaces.router, tags=["workspaces"])
api_router.include_router(projects.router, tags=["projects"])
api_router.include_router(boards.router, tags=["boards"])
api_router.include_router(issues.router, tags=["issues"])
api_router.include_router(comments.router, tags=["comments"])
api_router.include_router(users.router, tags=["users"])
