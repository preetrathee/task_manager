from functools import lru_cache
from typing import List

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    app_name: str = "ProofHub"
    environment: str = "local"
    api_v1_prefix: str = "/api/v1"

    mongo_uri: str = Field(..., alias="MONGO_URI")
    mongo_db: str = Field("proofhub", alias="MONGO_DB")

    jwt_secret_key: str = Field(..., alias="JWT_SECRET_KEY")
    jwt_algorithm: str = "HS256"
    access_token_expires_minutes: int = 30
    refresh_token_expires_minutes: int = 60 * 24 * 7

    cors_origins: List[str] = []

    gmail_credentials_path: str = Field("", alias="GMAIL_CREDENTIALS_PATH")
    gmail_sender: str = Field("", alias="GMAIL_SENDER")
    frontend_url: str = Field("http://localhost:5173", alias="FRONTEND_URL")


@lru_cache
def get_settings() -> Settings:
    return Settings()
