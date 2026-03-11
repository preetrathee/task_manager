from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from jose import JWTError, jwt

from app.api.deps import get_current_active_user
from app.core.config import get_settings
from app.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.auth import RefreshTokenRequest, Token, TokenPayload
from app.schemas.common import APIResponse
from app.schemas.user import UserCreate, UserOut
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth")


@router.post("/register", response_model=APIResponse[UserOut], status_code=status.HTTP_201_CREATED)
async def register_user(user_in: UserCreate) -> APIResponse[UserOut]:
    try:
        user_repo = UserRepository()
        existing_email = await user_repo.get_by_email(user_in.email.lower())
        if existing_email:
            raise HTTPException(status_code=400, detail="Email already registered")
        existing_username = await user_repo.get_by_username(user_in.username)
        if existing_username:
            raise HTTPException(status_code=400, detail="Username already registered")

        auth_service = AuthService(user_repo)
        user = await auth_service.register(user_in)
        return APIResponse(data=UserOut.model_validate(user))
    except Exception as e:
        print(f"Error during registration: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()) -> Token:
    auth_service = AuthService()
    user = await auth_service.authenticate(form_data.username, form_data.password)
    if user is None:
        raise HTTPException(status_code=400, detail="Incorrect credentials")
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Inactive user")

    user.last_login_at = datetime.now(timezone.utc)
    await user.save()

    access_token, refresh_token = auth_service.build_tokens(str(user.id))
    return Token(access_token=access_token, refresh_token=refresh_token)


@router.post("/refresh", response_model=Token)
async def refresh_token(payload: RefreshTokenRequest) -> Token:
    settings = get_settings()
    try:
        decoded = jwt.decode(payload.refresh_token, settings.jwt_secret_key, algorithms=[settings.jwt_algorithm])
        token_payload = TokenPayload(**decoded)
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    if token_payload.type != "refresh" or token_payload.sub is None:
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    access_token, refresh_token = AuthService().build_tokens(token_payload.sub)
    return Token(access_token=access_token, refresh_token=refresh_token)


@router.get("/me", response_model=APIResponse[UserOut])
async def read_me(current_user: User = Depends(get_current_active_user)) -> APIResponse[UserOut]:
    return APIResponse(data=UserOut.model_validate(current_user))
