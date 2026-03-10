from datetime import datetime, timezone

from beanie import Document
from pydantic import Field


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class BaseDocument(Document):
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)

    class Settings:
        use_state_management = True

    async def save(self, *args, **kwargs):  # type: ignore[override]
        self.updated_at = utc_now()
        return await super().save(*args, **kwargs)
