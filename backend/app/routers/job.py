# Jobs API
import datetime
from typing import List

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from backend.app.config import get_db
from backend.app.models import Application, EmploymentType, Job, User
from backend.app.services.auth import get_current_user
from backend.app.utils.base_model import BaseModel

router = APIRouter()

class EnumType(BaseModel):
    id: int
    name: str

class JobSchema(BaseModel):
    id: int
    title: str
    company: str
    location: str
    description: str
    url: str
    salary_lower: int
    salary_upper: int

    """
    posted_at = mapped_column(Date)
    workplace_model_id = mapped_column(Integer)
    employment_type_id = mapped_column(Integer)
    salary_desc = mapped_column(Text)
    ext_job_id = mapped_column(Text)
    job_level = mapped_column(Text)
    experience_years = mapped_column(Integer)
    category = mapped_column(Text)
    application_count = mapped_column(Integer)
    closing_date = mapped_column(Date)
    """
    posted_at: datetime.date | None
    workplace_model_id: int | None
    employment_type_id: int | None
    salary_desc: str | None
    ext_job_id: str | None
    job_level: str | None
    experience_years: int | None
    category: str | None
    application_count: int | None
    closing_date: datetime.date | None

    employment_type: EnumType | None

class JobAliveResponse(BaseModel):
    alive: bool

class JobApplicationSchema(BaseModel):
    user_id: int
    job_id: int
    timestamp: datetime.datetime
    status: bool | None
    interview_dt: datetime.datetime | None

@router.get("/alive", response_model=JobAliveResponse)
def alive() -> JobAliveResponse:
    return { "alive": True }

@router.get("/jobs", response_model=List[JobSchema])
def get_jobs(db: Session = Depends(get_db)):
    """
    Get all jobs in the system
    """
    data = db.scalars(select(Job)
                      .options(joinedload(Job.employment_type))).all()
    return data

@router.get("/employment-types", response_model=List[EnumType])
def get_employment_types(db: Session = Depends(get_db)):
    """
    Get all employment types in the system
    """
    data = db.scalars(select(EmploymentType)).all()
    return data

@router.post("/jobs/{job_id}/apply", response_model=JobApplicationSchema, status_code=201)
def apply_to_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Apply the current user to a job.
    """
    job = db.scalars(select(Job).where(Job.id == job_id)).one_or_none()
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found")

    existing = db.scalars(
        select(Application).where(
            Application.user_id == current_user.id,
            Application.job_id == job_id,
        )
    ).one_or_none()
    if existing is not None:
        raise HTTPException(status_code=409, detail="User already applied for this job")

    application = Application(
        user_id=current_user.id,
        job_id=job_id,
        timestamp=datetime.datetime.now(datetime.timezone.utc),
        status=None,
        interview_dt=None,
    )
    db.add(application)
    job.application_count = (job.application_count or 0) + 1
    db.commit()
    db.refresh(application)
    return application

@router.get("/applications", response_model=List[JobApplicationSchema])
def get_my_applications(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Get all applications for the current user.
    """
    data = db.scalars(
        select(Application)
        .where(Application.user_id == current_user.id)
        .order_by(Application.timestamp.desc())
    ).all()
    return data
