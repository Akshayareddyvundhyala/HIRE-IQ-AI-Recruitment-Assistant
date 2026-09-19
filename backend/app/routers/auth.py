"""
Authentication Router
POST /api/auth/register  — create account (password hashed with bcrypt)
POST /api/auth/login     — verify credentials, issue JWT
GET  /api/auth/me        — return current user from JWT
GET  /api/auth/user/{id} — public user lookup (for comparison feature)
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserLogin, UserResponse
from app.core.security import hash_password, verify_password, is_bcrypt_hash, create_access_token
from app.core.deps import get_current_user

router = APIRouter()


# ---------------------------------------------------------------------------
# Register
# ---------------------------------------------------------------------------

@router.post("/register", response_model=UserResponse, status_code=201)
def register(user: UserCreate, db: Session = Depends(get_db)):
    """Create a new user account. Password is stored as a bcrypt hash."""

    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


# ---------------------------------------------------------------------------
# Login
# ---------------------------------------------------------------------------

@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    """
    Authenticate user. Returns a JWT access token.

    Migration note: If an existing user's password is stored in plaintext
    (pre-migration), we verify it directly and then re-hash it transparently
    so that all passwords are bcrypt-hashed after first successful login.
    """

    existing_user = db.query(User).filter(User.email == user.email).first()
    if not existing_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    password_ok = False

    if is_bcrypt_hash(existing_user.password):
        # Normal path: compare against bcrypt hash
        password_ok = verify_password(user.password, existing_user.password)
    else:
        # Migration path: password is still stored in plaintext
        # Verify plaintext match, then upgrade to bcrypt hash
        if user.password == existing_user.password:
            password_ok = True
            # Transparently upgrade to bcrypt
            existing_user.password = hash_password(user.password)
            db.commit()

    if not password_ok:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    # Issue JWT
    token = create_access_token({
        "user_id": existing_user.id,
        "role": existing_user.role,
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": existing_user.id,
            "name": existing_user.name,
            "email": existing_user.email,
            "role": existing_user.role,
        },
    }


# ---------------------------------------------------------------------------
# Me (JWT-protected)
# ---------------------------------------------------------------------------

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    """Return the currently authenticated user (validated from JWT)."""
    return current_user


# ---------------------------------------------------------------------------
# User lookup (used by comparison feature — kept public for backward compat)
# ---------------------------------------------------------------------------

@router.get("/user/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    """
    Get user details by user ID.
    Used for fetching candidate names in the comparison feature.
    Password is never included in the response.
    """
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role,
    }