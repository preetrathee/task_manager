from datetime import datetime
from typing import Optional

from beanie import Indexed
from pydantic import EmailStr, Field

from app.models.base import BaseDocument


class User(BaseDocument):
    email: Indexed(EmailStr, unique=True)
    username: Indexed(str, unique=True)
    name: str
    password_hash: str
    avatar_url: Optional[str] = None
    is_active: bool = True
    last_login_at: Optional[datetime] = None

    class Settings:
        name = "users"
        indexes = ["email", "username"]
