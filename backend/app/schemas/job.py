from pydantic import BaseModel


class JobCreate(BaseModel):
    recruiter_id: int
    title: str
    skills: str
    experience: str
    description: str


class JobResponse(BaseModel):
    id: int
    recruiter_id: int
    title: str
    skills: str
    experience: str
    description: str

    class Config:
        from_attributes = True