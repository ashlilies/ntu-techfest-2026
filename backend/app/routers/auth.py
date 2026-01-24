# Coming soon
from typing import Annotated
import bcrypt
from fastapi import APIRouter, Depends, HTTPException, Response
from fastapi.security import OAuth2PasswordRequestFormStrict
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.app.config.db import get_db
from backend.app.models.generated.generated_models import User
from backend.app.services.auth import create_access_token, create_refresh_token, get_base_jwt, refresh_access_token, revoke_refresh_token

router = APIRouter()

class AuthTokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str

class AuthMessageResponse(BaseModel):
    message: str

def gen_tok(user: User, db: Session):
    tok_data = get_base_jwt(user, db)
    access_token = create_access_token(tok_data)
    refresh_token = create_refresh_token(tok_data, db)
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer"
    }

# TODO: Revocation support
@router.post("/token", response_model=AuthTokenResponse | AuthMessageResponse)
def login(
        form_data: Annotated[OAuth2PasswordRequestFormStrict, Depends()],
        response: Response,
        db: Session = Depends(get_db)):
    email = form_data.username
    password = form_data.password

    user = db.scalars(select(User).where(User.email == email)).one_or_none()
    if user is None:
        response.status_code = 401
        return { "message": "Invalid email or password" }

    pb_bytes = password.encode("utf-8")
    hash_bytes = user.password_hash.encode("utf-8")
    if not bcrypt.checkpw(pb_bytes, hash_bytes):
        response.status_code = 401
        return { "message": "Invalid email or password" }

    if not user.is_enabled:
        response.status_code = 401
        return { "message": "User account is disabled" }

    tok = gen_tok(user, db)
    return tok


class RefreshRequest(BaseModel):
    refresh_token: str


@router.post("/refresh", response_model=AuthTokenResponse)
def refresh_token(body: RefreshRequest, db: Session = Depends(get_db)):
    """
    Endpoint to refresh access and refresh tokens using the provided refresh token.
    """
    return refresh_access_token(body.refresh_token, db)

class RegisterPostBody(BaseModel):
    full_name: str
    email: str
    password: str

@router.post("/register", response_model=AuthMessageResponse)
def register(pb: RegisterPostBody, response: Response, db: Session = Depends(get_db)):
    pw_bytes = pb.password.encode("utf-8")
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(pw_bytes, salt)

    # check if user with same email already exists
    exist_user = db.scalars(select(User)
                            .where(User.email == pb.email)).one_or_none()
    if exist_user is not None:
        response.status_code = 400
        return { "message": "User with same email already exists" }

    user = User()
    user.full_name = pb.full_name
    user.email = pb.email
    user.password_hash = hashed.decode("utf-8")
    user.is_enabled = False

    db.add(user)
    db.commit()

    return { "message": "User registered successfully" }


class LogoutRequest(BaseModel):
    refresh_token: str


@router.post("/logout", response_model=AuthMessageResponse)
def logout(body: LogoutRequest, db: Session = Depends(get_db)):
    """
    Revoke a refresh token by deleting it from the database.
    Will take effect on the next token refresh.
    """
    res = revoke_refresh_token(body.refresh_token, db)

    if not res:
        # Token not found or already revoked
        raise HTTPException(
            status_code=404,
            detail="Refresh token not found or already revoked",
        )

    return {"message": "Logged out successfully"}
