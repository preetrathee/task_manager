from typing import Optional

from app.core.security import create_access_token, create_refresh_token, get_password_hash, verify_password
from app.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate


class AuthService:
    def __init__(self, user_repository: Optional[UserRepository] = None) -> None:
        self.user_repository = user_repository or UserRepository()

    async def authenticate(self, identifier: str, password: str) -> Optional[User]:
        if "@" in identifier:
            user = await self.user_repository.get_by_email(identifier.lower())
        else:
            user = await self.user_repository.get_by_username(identifier)

        if user is None:
            return None

        if not verify_password(password, user.password_hash):
            return None

        return user

    async def register(self, user_data: UserCreate) -> User:
        user = User(
            email=user_data.email.lower(),
            username=user_data.username,
            name=user_data.name,
            password_hash=get_password_hash(user_data.password),
        )
        return await self.user_repository.create(user)

    def build_tokens(self, subject: str) -> tuple[str, str]:
        access_token = create_access_token(subject)
        refresh_token = create_refresh_token(subject)
        return access_token, refresh_token
