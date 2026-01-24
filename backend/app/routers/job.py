# Jobs API
import datetime
from typing import List

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from backend.app.config import get_db
from backend.app.models import Job, EmploymentType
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

@router.get("/alive")
def alive():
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
