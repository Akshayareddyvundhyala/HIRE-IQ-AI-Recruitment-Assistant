from sqlalchemy import Column, Integer, String, DateTime
from app.database.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False, index=True)
    password = Column(String(255), nullable=True)  # Nullable for OAuth users
    role = Column(String(50), default="candidate")
    
    # Password Reset OTP
    reset_otp = Column(String(6), nullable=True)
    reset_otp_expiry = Column(DateTime, nullable=True)
    
    # OAuth
    google_id = Column(String(255), unique=True, nullable=True)
    oauth_provider = Column(String(50), nullable=True)

    # Profile details
    organization_email = Column(String(150), nullable=True)
    phone = Column(String(30), nullable=True)
    company_name = Column(String(150), nullable=True)
    location = Column(String(150), nullable=True)
    