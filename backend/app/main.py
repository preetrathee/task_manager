from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import get_settings
from app.core.logging import configure_logging
from app.db.mongo import init_db
from app.websockets.routes import router as websocket_router


def create_app() -> FastAPI:
    settings = get_settings()

    configure_logging()

    app = FastAPI(title=settings.app_name)

    if settings.cors_origins:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=settings.cors_origins,
            allow_credentials=True,
            allow_methods=["*"],
            allow_headers=["*"],
        )

    @app.on_event("startup")
    async def startup_event() -> None:
        await init_db()

    app.include_router(api_router, prefix=settings.api_v1_prefix)
    app.include_router(websocket_router)

    return app


app = create_app()
