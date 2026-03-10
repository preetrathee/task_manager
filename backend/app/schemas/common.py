from typing import Generic, List, Optional, TypeVar

from pydantic import BaseModel

T = TypeVar("T")


class APIResponse(BaseModel, Generic[T]):
    data: Optional[T] = None
    message: str = ""


class PageMeta(BaseModel):
    page: int
    size: int
    total: int


class Page(BaseModel, Generic[T]):
    items: List[T]
    meta: PageMeta
