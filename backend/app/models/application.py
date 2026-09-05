from sqlalchemy import Column, Integer, String, Float, ForeignKey, JSON
from app.database.database import Base


class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)

    candidate_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    resume_id = Column(
        Integer,
        ForeignKey("resumes.id"),
        nullable=False
    )

    job_id = Column(
        Integer,
        ForeignKey("jobs.id"),
        nullable=False
    )

    match_score = Column(Float, default=0)
    ats_score = Column(Float, default=0)
    
    # Store AI explanation data
    explanation = Column(JSON, nullable=True)

    status = Column(
        String(50),
        default="applied"
    )