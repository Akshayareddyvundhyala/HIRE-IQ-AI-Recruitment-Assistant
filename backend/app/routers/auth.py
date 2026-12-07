"""
Authentication Router
POST /api/auth/register  — create account (password hashed with bcrypt)
POST /api/auth/login     — verify credentials, issue JWT
GET  /api/auth/me        — return current user from JWT
GET  /api/auth/user/{id} — public user lookup (for comparison feature)
POST /api/auth/forgot-password — request OTP for password reset
POST /api/auth/verify-otp — verify OTP code
POST /api/auth/reset-password — reset password with OTP
POST /api/auth/google — Google OAuth login
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import random
import string

from app.database.database import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserLogin, UserResponse, UserProfileUpdate
from app.core.security import hash_password, verify_password, is_bcrypt_hash, create_access_token
from app.core.deps import get_current_user
from app.services.email_service import send_otp_email, send_password_changed_email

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
            "organization_email": existing_user.organization_email,
            "phone": existing_user.phone,
            "company_name": existing_user.company_name,
            "location": existing_user.location,
        },
    }


# ---------------------------------------------------------------------------
# Me (JWT-protected)
# ---------------------------------------------------------------------------

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    """Return the currently authenticated user (validated from JWT)."""
    return current_user


@router.put("/profile", response_model=UserResponse)
def update_profile(
    profile: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update the currently authenticated user's profile details."""
    if profile.name is not None and profile.name.strip():
        current_user.name = profile.name.strip()

    if profile.email is not None and profile.email != current_user.email:
        existing = db.query(User).filter(
            User.email == profile.email,
            User.id != current_user.id
        ).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already in use"
            )
        current_user.email = profile.email

    if profile.organization_email is not None:
        current_user.organization_email = profile.organization_email.strip() or None
    if profile.phone is not None:
        current_user.phone = profile.phone.strip() or None
    if profile.company_name is not None:
        current_user.company_name = profile.company_name.strip() or None
    if profile.location is not None:
        current_user.location = profile.location.strip() or None

    db.commit()
    db.refresh(current_user)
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



# ---------------------------------------------------------------------------
# Forgot Password - Request OTP
# ---------------------------------------------------------------------------

@router.post("/forgot-password")
def forgot_password(email: str, db: Session = Depends(get_db)):
    """
    Request password reset OTP.
    Generates a 6-digit OTP and sends it via email.
    OTP expires in 10 minutes.
    """
    
    # Find user by email
    user = db.query(User).filter(User.email == email).first()
    if not user:
        # Don't reveal if email exists or not (security best practice)
        return {
            "success": True,
            "message": "If the email exists, an OTP has been sent."
        }
    
    # Check if user is OAuth user (no password)
    if user.oauth_provider:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"This account uses {user.oauth_provider} login. Please use {user.oauth_provider} to sign in."
        )
    
    # Generate 6-digit OTP
    otp = ''.join(random.choices(string.digits, k=6))
    
    # Set expiry to 10 minutes from now
    expiry = datetime.utcnow() + timedelta(minutes=10)
    
    # Save OTP to database
    user.reset_otp = otp
    user.reset_otp_expiry = expiry
    db.commit()
    
    # Send OTP via email
    try:
        send_otp_email(user.email, otp, user.name)
    except Exception as e:
        print(f"Failed to send OTP email: {e}")
        # Continue anyway - OTP is saved in DB
    
    return {
        "success": True,
        "message": "OTP sent to your email address. It will expire in 10 minutes.",
        "email": email
    }


# ---------------------------------------------------------------------------
# Verify OTP
# ---------------------------------------------------------------------------

@router.post("/verify-otp")
def verify_otp(email: str, otp: str, db: Session = Depends(get_db)):
    """
    Verify the OTP code.
    Returns a temporary token for password reset.
    """
    
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Check if OTP exists
    if not user.reset_otp:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP request found. Please request a new OTP."
        )
    
    # Check if OTP expired
    if datetime.utcnow() > user.reset_otp_expiry:
        user.reset_otp = None
        user.reset_otp_expiry = None
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="OTP has expired. Please request a new one."
        )
    
    # Verify OTP
    if user.reset_otp != otp:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid OTP. Please try again."
        )
    
    # OTP is valid
    return {
        "success": True,
        "message": "OTP verified successfully",
        "email": email
    }


# ---------------------------------------------------------------------------
# Reset Password
# ---------------------------------------------------------------------------

@router.post("/reset-password")
def reset_password(email: str, otp: str, new_password: str, db: Session = Depends(get_db)):
    """
    Reset password using OTP.
    OTP must be verified first.
    """
    
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Check if OTP exists
    if not user.reset_otp:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No OTP request found. Please request a new OTP."
        )
    
    # Check if OTP expired
    if datetime.utcnow() > user.reset_otp_expiry:
        user.reset_otp = None
        user.reset_otp_expiry = None
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="OTP has expired. Please request a new one."
        )
    
    # Verify OTP one more time
    if user.reset_otp != otp:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid OTP"
        )
    
    # Validate new password
    if len(new_password) < 6:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password must be at least 6 characters long"
        )
    
    # Update password
    user.password = hash_password(new_password)
    
    # Clear OTP
    user.reset_otp = None
    user.reset_otp_expiry = None
    
    db.commit()
    
    # Send confirmation email
    try:
        send_password_changed_email(user.email, user.name)
    except Exception as e:
        print(f"Failed to send confirmation email: {e}")
    
    return {
        "success": True,
        "message": "Password reset successfully. You can now login with your new password."
    }


# ---------------------------------------------------------------------------
# Google OAuth Login
# ---------------------------------------------------------------------------

@router.post("/google")
def google_oauth(data: dict, db: Session = Depends(get_db)):
    """
    Authenticate or register user via Google OAuth.
    Expects an authorization code from Google OAuth flow.
    """
    
    try:
        code = data.get('code')
        redirect_uri = data.get('redirect_uri')
        
        if not code:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Authorization code is required"
            )
        
        from google.oauth2 import id_token
        from google.auth.transport import requests as google_requests
        import requests
        
        # Exchange authorization code for access token
        from app.config.settings import settings
        GOOGLE_CLIENT_ID = settings.GOOGLE_CLIENT_ID
        GOOGLE_CLIENT_SECRET = settings.GOOGLE_CLIENT_SECRET
        
        print(f"DEBUG: Client ID: {GOOGLE_CLIENT_ID}")
        print(f"DEBUG: Client Secret length: {len(GOOGLE_CLIENT_SECRET)}")
        print(f"DEBUG: Redirect URI: {redirect_uri}")
        
        token_endpoint = 'https://oauth2.googleapis.com/token'
        token_data = {
            'code': code,
            'client_id': GOOGLE_CLIENT_ID,
            'client_secret': GOOGLE_CLIENT_SECRET,
            'redirect_uri': redirect_uri,
            'grant_type': 'authorization_code'
        }
        
        token_response = requests.post(token_endpoint, data=token_data)
        token_json = token_response.json()
        
        print(f"DEBUG: Token response: {token_json}")
        
        if 'error' in token_json:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Token exchange failed: {token_json.get('error_description', token_json['error'])}"
            )
        
        google_access_token = token_json.get('access_token')
        id_token_jwt = token_json.get('id_token')
        
        # Verify ID token and extract user info
        idinfo = id_token.verify_oauth2_token(
            id_token_jwt,
            google_requests.Request(),
            GOOGLE_CLIENT_ID
        )
        
        # Extract user info from Google
        google_id = idinfo['sub']
        email = idinfo['email']
        name = idinfo.get('name', email.split('@')[0])
        
        # Check if user already exists
        user = db.query(User).filter(User.email == email).first()
        
        if user:
            # User exists - update Google ID if not set
            if not user.google_id:
                user.google_id = google_id
                user.oauth_provider = 'google'
                db.commit()
        else:
            # Create new user
            user = User(
                name=name,
                email=email,
                password=None,  # No password for OAuth users
                role='candidate',  # Default role
                google_id=google_id,
                oauth_provider='google'
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        
        # Generate JWT token
        token = create_access_token({
            "user_id": user.id,
            "role": user.role,
        })
        
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "role": user.role,
                "organization_email": user.organization_email,
                "phone": user.phone,
                "company_name": user.company_name,
                "location": user.location,
            },
        }
        
    except ValueError as e:
        # Invalid token
        print(f"DEBUG: ValueError: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid Google token: {str(e)}"
        )
    except ImportError as e:
        print(f"DEBUG: ImportError: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Google OAuth library not installed. Run: pip install google-auth"
        )
    except Exception as e:
        print(f"DEBUG: Exception: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Google OAuth error: {str(e)}"
        )
