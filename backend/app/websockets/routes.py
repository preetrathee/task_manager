from typing import Optional

from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from jose import JWTError, jwt

from app.core.config import get_settings
from app.models.user import User
from app.websockets.manager import manager

router = APIRouter(prefix="/ws")


@router.websocket("/projects/{project_id}")
async def project_updates(websocket: WebSocket, project_id: str, token: Optional[str] = None) -> None:
    settings = get_settings()
    if not token:
        await websocket.close(code=1008)
        return

    try:
        payload = jwt.decode(token, settings.jwt_secret_key, algorithms=[settings.jwt_algorithm])
        user_id = payload.get("sub")
        if not user_id:
            raise JWTError()
    except JWTError:
        await websocket.close(code=1008)
        return

    user = await User.get(user_id)
    if user is None or not user.is_active:
        await websocket.close(code=1008)
        return

    await manager.connect(project_id, websocket)

    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(project_id, websocket)
