from typing import Optional

from beanie import PydanticObjectId

from app.models.user import User


class UserRepository:
    async def get_by_id(self, user_id: PydanticObjectId) -> Optional[User]:
        return await User.get(user_id)

    async def get_by_email(self, email: str) -> Optional[User]:
        return await User.find_one(User.email == email)

    async def get_by_username(self, username: str) -> Optional[User]:
        return await User.find_one(User.username == username)

    async def list_all(self) -> list[User]:
        return await User.find().sort("+name").to_list()

    async def create(self, user: User) -> User:
        await user.insert()
        return user
