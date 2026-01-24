import datetime
from datetime import timedelta
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy import delete, select, text
from sqlalchemy.orm import Session
from backend.app.config.db import get_db
from backend.app.models.generated.generated_models import RefreshToken, User
from backend.app.utils import getenv
from backend.app.utils.get_user_roles import get_user_roles

# Configuration constants
SECRET_KEY = getenv("JWT_SECRET_KEY")
ALGORITHM = getenv("JWT_HS_ALGO")
ACCESS_TOKEN_EXPIRE_MINUTES = int(getenv("JWT_ACCESS_TOKEN_EXPIRE_MINUTES"))
REFRESH_TOKEN_EXPIRE_DAYS = int(getenv("JWT_REFRESH_TOKEN_EXPIRE_DAYS"))

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/token")
oauth2_scheme_optional = OAuth2PasswordBearer(tokenUrl="/auth/token", auto_error=False)


# --- JWT Utility Functions ---
def create_jwt(data: dict, expires_delta: timedelta) -> str:
    """
    General utility to create a JWT token with the given expiration time.
    """
    current_time = datetime.datetime.now(datetime.timezone.utc)
    expire = current_time + expires_delta
    data.update({"iat": current_time, "exp": expire})
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)


def verify_jwt(token: str) -> dict:
    """
    General utility to decode and verify a JWT token.
    """
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )


def get_base_jwt(user: User, db: Session) -> dict:
    """
    Generate the base JWT token with user data.
    """
    return {
        "sub": str(user.id),
        "email": user.email,
        "roles": get_user_roles(user.id, db),
    }


# --- Token Creation Functions ---
def create_access_token(data: dict) -> str:
    """
    Create an access token with a short expiration time.
    """
    return create_jwt(data, timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))


def create_refresh_token(data: dict, db: Session) -> str:
    """
    Create a refresh token with a long expiration time.
    """
    td = timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    tok = create_jwt(data, td)

    # save to DB. cache expiry date for ease of use
    exp = datetime.datetime.now() + td
    tok_rec = RefreshToken(
        user_id=int(data["sub"]),
        token=tok,
        expires_at=exp,
    )
    db.add(tok_rec)
    db.commit()

    return tok


# --- Token Verification Functions ---
def refresh_access_token(refresh_token: str, db: Session) -> dict:
    """
    Verifies the refresh token and generates new access and refresh tokens.
    """
    payload = verify_jwt(refresh_token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token",
        )

     # Check if the token exists in the database
    token_record = db.scalars(
        select(RefreshToken).where(RefreshToken.token == refresh_token)
    ).one_or_none()

    now = datetime.datetime.now(datetime.timezone.utc)
    if not token_record or token_record.expires_at < now:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
        )

    # Get the associated user
    user = db.scalars(select(User).where(User.id == token_record.user_id)).one_or_none()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )

    if not user.is_enabled:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account is disabled",
        )

    # Revoke the old refresh token
    db.delete(token_record)
    db.commit()

    # Generate new tokens
    new_payload = get_base_jwt(user, db)
    access_token = create_access_token(new_payload)
    new_refresh_token = create_refresh_token(new_payload, db)

    # Generate new tokens
    return {
        "access_token": access_token,
        "refresh_token": new_refresh_token,
        "token_type": "bearer",
    }

def revoke_refresh_token(refresh_token: str, db: Session) -> bool:
    # Query the database to find the token
    token_record = db.scalars(
        select(RefreshToken).where(RefreshToken.token == refresh_token)
    ).one_or_none()

    if not token_record:
        # Token not found or already revoked
        return False

    # Delete the token from the database
    db.delete(token_record)
    db.commit()
    return True


def cleanup_expired_tokens(db: Session):
    """
    Delete expired refresh tokens from the database.
    """
    now = datetime.datetime.now(datetime.timezone.utc)

    # Use SQLAlchemy 2.0 async ORM for deletion
    db.execute(
        delete(RefreshToken).where(RefreshToken.expires_at < now)
    )
    db.commit()


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
) -> User:
    """
    Dependency to retrieve the current user based on an access token.
    """
    payload = verify_jwt(token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Fetch the user
    user = db.scalars(select(User).where(User.id == int(user_id))).one_or_none()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user


def get_current_user_optional(
    token: str | None = Depends(oauth2_scheme_optional),
    db: Session = Depends(get_db),
) -> User | None:
    """
    Optional dependency to retrieve the current user when a token is present.
    """
    if not token:
        return None
    payload = verify_jwt(token)
    user_id = payload.get("sub")
    if not user_id:
        return None
    return db.scalars(select(User).where(User.id == int(user_id))).one_or_none()


def get_current_user_rbac(
    required_roles: list[str],
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    """
    Extends get_current_user to also validate roles if required_roles is provided.
    Ensures at least one of the required roles.
    Usage as endpoint parameter:
    user = Depends(partial(get_current_user_rbac, ["investment"]))
    """
    # Decode and verify the JWT
    payload = verify_jwt(token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
        )

    # Fetch the user
    user = db.scalars(select(User).where(User.id == int(user_id))).one_or_none()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )

    # Fetch roles if required
    if required_roles:
        query = text("""
            SELECT r.code
            FROM auth.user_role ur
            JOIN auth.role r ON ur.role_id = r.id
            WHERE ur.user_id = :user_id
        """)
        user_roles = [row[0] for row in db.execute(query, {"user_id": user_id}).fetchall()]

        # Validate roles
        if not set(required_roles).intersection(user_roles):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"User does not have any one of the required roles: {required_roles}",
            )

    return user


# def require_roles(required_roles: list[str]):
#     """
#         Usage:
#         @router.post("/calculate/{warehouse_id}",
#              dependencies=[Depends(require_roles(["investment"]))])

#         or

#         _roles = Depends(require_roles(["investment"]))
#         as a parameter.
#     """
#     def role_dependency(
#         current_user: User = Depends(get_current_user), db: Session = Depends(get_db)
#     ):
#         """
#         Dependency to enforce roles for an endpoint.
#         """
#         user_roles = get_user_roles(current_user.id, db)
#         if not set(required_roles).intersection(user_roles):
#             raise HTTPException(
#                 status_code=status.HTTP_403_FORBIDDEN,
#                 detail=f"User does not have required roles: {required_roles}",
#             )
#     return role_dependency
