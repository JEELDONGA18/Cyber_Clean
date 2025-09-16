from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from .config import settings


security = HTTPBearer(auto_error=False)


def get_static_auth_token() -> str:
    return settings.jwt_secret  # reuse as static token in dev


def require_token(creds: HTTPAuthorizationCredentials | None = Depends(security)) -> None:
    if not creds or creds.scheme.lower() != "bearer" or creds.credentials != get_static_auth_token():
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")


