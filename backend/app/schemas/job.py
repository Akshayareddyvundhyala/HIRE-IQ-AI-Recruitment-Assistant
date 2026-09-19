from typing import Optional
from pydantic import BaseModel


class JobCreate(BaseModel):
    recruiter_id: int
    title: str
    skills: str
    experience: str
    description: str
    status: Optional[str] = "active"


class JobResponse(BaseModel):
    id: int
    recruiter_id: int
    title: str
    skills: str
    experience: str
    description: str
    status: Optional[str] = "active"

    class Config:
        from_attributes = True