from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.database.database import Base


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)

    recruiter_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    title = Column(String(200), nullable=False)

    skills = Column(Text, nullable=False)

    experience = Column(String(100), nullable=False)

    description = Column(Text, nullable=False)

    status = Column(String(20), default="active", nullable=False)