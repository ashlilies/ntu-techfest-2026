# Jobs API (admin only)
import datetime
from functools import partial

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.app.config import get_db
from backend.app.models import Application, Job, User
from backend.app.services.auth import get_current_user_rbac
from backend.app.utils.base_model import BaseModel

router = APIRouter()

class AdminJobAliveResponse(BaseModel):
    alive: bool

class ApplicationDecision(BaseModel):
    status: bool
    interview_dt: datetime.datetime | None = None

class AdminJobApplicationSchema(BaseModel):
    user_id: int
    job_id: int
    timestamp: datetime.datetime
    status: bool | None
    interview_dt: datetime.datetime | None

@router.get("/alive", response_model=AdminJobAliveResponse)
def alive():
    return { "alive": True }

@router.patch("/applications/{user_id}/{job_id}", response_model=AdminJobApplicationSchema)
def decide_application(
    user_id: int,
    job_id: int,
    body: ApplicationDecision,
    db: Session = Depends(get_db),
    current_user: User = Depends(partial(get_current_user_rbac, ["admin"])),
):
    """
    Accept or decline a job application (admin only).
    """
    _ = current_user
    application = db.scalars(
        select(Application).where(
            Application.user_id == user_id,
            Application.job_id == job_id,
        )
    ).one_or_none()
    if application is None:
        raise HTTPException(status_code=404, detail="Application not found")

    job = db.scalars(select(Job).where(Job.id == job_id)).one_or_none()
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found")

    application.status = body.status
    application.interview_dt = body.interview_dt
    db.commit()
    db.refresh(application)
    return application

@router.get("/applications", response_model=list[AdminJobApplicationSchema])
def list_applications(
    db: Session = Depends(get_db),
    current_user: User = Depends(partial(get_current_user_rbac, ["admin"])),
):
    """
    List all job applications (admin only).
    """
    _ = current_user
    data = db.scalars(
        select(Application)
        .order_by(Application.timestamp.desc())
    ).all()
    return data
