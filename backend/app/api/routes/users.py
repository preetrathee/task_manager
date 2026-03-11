from fastapi import APIRouter, Depends

from app.api.deps import get_current_active_user
from app.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.common import APIResponse
from app.schemas.user import UserOut

router = APIRouter(prefix="/users")


@router.get("", response_model=APIResponse[list[UserOut]])
async def list_users(current_user: User = Depends(get_current_active_user)) -> APIResponse[list[UserOut]]:
    users = await UserRepository().list_all()
    return APIResponse(data=[UserOut.model_validate(user) for user in users])
