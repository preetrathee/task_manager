from typing import Tuple


def get_skip_limit(page: int, size: int) -> Tuple[int, int]:
    page = max(page, 1)
    size = min(max(size, 1), 100)
    skip = (page - 1) * size
    return skip, size
