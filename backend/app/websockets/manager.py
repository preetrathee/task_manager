from __future__ import annotations

import logging
from typing import Any, Dict, Set

from fastapi import WebSocket

logger = logging.getLogger("app.websockets")


class ConnectionManager:
    def __init__(self) -> None:
        self._project_connections: Dict[str, Set[WebSocket]] = {}

    async def connect(self, project_id: str, websocket: WebSocket) -> None:
        await websocket.accept()
        self._project_connections.setdefault(project_id, set()).add(websocket)
        logger.info("WebSocket connected", extra={"project_id": project_id})

    def disconnect(self, project_id: str, websocket: WebSocket) -> None:
        connections = self._project_connections.get(project_id)
        if not connections:
            return
        connections.discard(websocket)
        if not connections:
            self._project_connections.pop(project_id, None)
        logger.info("WebSocket disconnected", extra={"project_id": project_id})

    async def broadcast_project(self, project_id: str, message: Dict[str, Any]) -> None:
        connections = list(self._project_connections.get(project_id, set()))
        if not connections:
            return
        for socket in connections:
            try:
                await socket.send_json(message)
            except Exception:
                self.disconnect(project_id, socket)


manager = ConnectionManager()
