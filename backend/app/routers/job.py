# Jobs API
import datetime
import os
import uuid
from pathlib import Path
from typing import List

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from fastapi.responses import FileResponse
from PyPDF2 import PdfReader
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from backend.app.config import get_db
from backend.app.models import (
    Application,
    EmploymentType,
    Job,
    JobRequirementUser,
    JobRequirements,
    User,
    UserJobScoring,
)
from backend.app.services.auth import get_current_user, get_current_user_optional
from backend.app.services.oai import get_job_requirements, get_job_scores, get_skills_from_resume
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
    job_requirements: List["JobRequirementsSchema"] | None

class JobRequirementsSchema(BaseModel):
    id: int
    job_id: int
    description: str
    timestamp: datetime.datetime
    is_meet_requirement: bool | None

class JobAliveResponse(BaseModel):
    alive: bool

class JobApplicationSchema(BaseModel):
    user_id: int
    job_id: int
    timestamp: datetime.datetime
    status: bool | None
    interview_dt: datetime.datetime | None

class JobMatchResponse(BaseModel):
    job_id: int
    match_score: int
    hire_score: int
    interest_score: int
    timestamp: datetime.datetime

class JobResumeUploadResponse(BaseModel):
    resume_id: str
    filename: str
    stored_path: str
    uploaded_at: datetime.datetime

class JobResumeInfoResponse(BaseModel):
    filename: str
    stored_path: str
    uploaded_at: datetime.datetime

class JobResumeDownloadResponse(BaseModel):
    filename: str
    stored_path: str
    uploaded_at: datetime.datetime

def _extract_resume_text(path: Path) -> str:
    if path.suffix.lower() == ".pdf":
        with path.open("rb") as f:
            reader = PdfReader(f)
            chunks = []
            for page in reader.pages:
                chunks.append(page.extract_text() or "")
        return "\n".join(chunks).strip()
    return path.read_text(encoding="utf-8", errors="ignore").strip()

def _split_requirements(text: str) -> list[str]:
    requirements = []
    for line in text.splitlines():
        clean = line.strip()
        if not clean:
            continue
        clean = clean.lstrip("-•*").strip()
        if clean:
            requirements.append(clean)
    if not requirements:
        requirements = [text.strip()] if text.strip() else []
    return requirements

def _get_latest_resume_path(user_id: int) -> Path | None:
    base_dir = Path(__file__).resolve().parents[1] / "upload"
    user_dir = base_dir / str(user_id)
    if not user_dir.exists():
        return None
    resume_path = None
    latest_mtime = -1.0
    for path in user_dir.rglob("*"):
        if path.is_file():
            mtime = path.stat().st_mtime
            if mtime > latest_mtime:
                latest_mtime = mtime
                resume_path = path
    return resume_path

def _parse_skills(text: str) -> list[str]:
    skills = []
    for line in text.splitlines():
        clean = line.strip()
        if not clean:
            continue
        clean = clean.lstrip("-•*").strip()
        if clean:
            skills.append(clean.lower())
    return skills

def _matches_requirement(requirement: str, skills: list[str]) -> bool:
    req = requirement.lower()
    return any(skill in req or req in skill for skill in skills)

@router.get("/alive", response_model=JobAliveResponse)
def alive() -> JobAliveResponse:
    return { "alive": True }

@router.get("/jobs", response_model=List[JobSchema])
def get_jobs(
    db: Session = Depends(get_db),
    current_user: User | None = Depends(get_current_user_optional),
):
    """
    Get all jobs in the system
    """
    data = (
        db.execute(
            select(Job).options(
                joinedload(Job.employment_type),
                joinedload(Job.job_requirements),
            )
        )
        .unique()
        .scalars()
        .all()
    )

    for job in data:
        if job.job_requirements:
            continue
        if not job.description:
            continue
        req_text = get_job_requirements(job.description)
        for requirement in _split_requirements(req_text):
            req = JobRequirements(
                job_id=job.id,
                description=requirement,
                timestamp=datetime.datetime.now(datetime.timezone.utc),
            )
            db.add(req)
            db.commit()
            job.job_requirements.append(req)

    if current_user is None:
        return data

    requirement_list = [
        req for job in data for req in (job.job_requirements or [])
    ]
    if not requirement_list:
        return data

    requirement_ids = [req.id for req in requirement_list]
    existing = db.scalars(
        select(JobRequirementUser).where(
            JobRequirementUser.user_id == current_user.id,
            JobRequirementUser.job_requirement_id.in_(requirement_ids),
        )
    ).all()
    existing_map = {rec.job_requirement_id: rec for rec in existing}

    now = datetime.datetime.now(datetime.timezone.utc)
    stale_ids = set()
    for req_id in requirement_ids:
        rec = existing_map.get(req_id)
        if rec is None:
            stale_ids.add(req_id)
            continue
        rec_ts = rec.timestamp
        if rec_ts.tzinfo is None:
            rec_ts = rec_ts.replace(tzinfo=datetime.timezone.utc)
        if now - rec_ts >= datetime.timedelta(minutes=15):
            stale_ids.add(req_id)

    if stale_ids:
        resume_path = _get_latest_resume_path(current_user.id)
        if resume_path is not None:
            resume_text = _extract_resume_text(resume_path)
            if resume_text:
                skills_text = get_skills_from_resume(resume_text)
                skills = _parse_skills(skills_text)
                for req in requirement_list:
                    if req.id not in stale_ids:
                        continue
                    is_meet = _matches_requirement(req.description, skills)
                    rec = existing_map.get(req.id)
                    if rec is None:
                        rec = JobRequirementUser(
                            job_requirement_id=req.id,
                            user_id=current_user.id,
                            is_meet_requirement=is_meet,
                            timestamp=now,
                        )
                        db.add(rec)
                        existing_map[req.id] = rec
                    else:
                        rec.is_meet_requirement = is_meet
                        rec.timestamp = now
                db.commit()

    for req in requirement_list:
        rec = existing_map.get(req.id)
        req.is_meet_requirement = rec.is_meet_requirement if rec else None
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

@router.post("/resume", response_model=JobResumeUploadResponse, status_code=201)
def upload_resume(
    resume: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
):
    """
    Upload a resume for the current user.
    """
    base_dir = Path(__file__).resolve().parents[1] / "upload"
    safe_name = os.path.basename(resume.filename or "resume.txt")
    resume_id = str(uuid.uuid4())
    user_dir = base_dir / str(current_user.id) / resume_id
    user_dir.mkdir(parents=True, exist_ok=True)
    target_path = user_dir / safe_name

    with target_path.open("wb") as f:
        content = resume.file.read()
        if not content:
            raise HTTPException(status_code=400, detail="Resume file is empty")
        f.write(content)

    stored_rel = target_path.relative_to(base_dir)
    return JobResumeUploadResponse(
        resume_id=resume_id,
        filename=safe_name,
        stored_path=str(stored_rel),
        uploaded_at=datetime.datetime.now(datetime.timezone.utc),
    )

@router.get("/resume", response_model=JobResumeInfoResponse)
def get_resume_info(
    current_user: User = Depends(get_current_user),
):
    """
    Get the latest uploaded resume filename for the current user.
    """
    resume_path = _get_latest_resume_path(current_user.id)
    if resume_path is None:
        raise HTTPException(status_code=404, detail="Resume not found")

    base_dir = Path(__file__).resolve().parents[1] / "upload"
    stored_rel = resume_path.relative_to(base_dir)
    uploaded_at = datetime.datetime.fromtimestamp(
        resume_path.stat().st_mtime,
        tz=datetime.timezone.utc,
    )
    return JobResumeInfoResponse(
        filename=resume_path.name,
        stored_path=str(stored_rel),
        uploaded_at=uploaded_at,
    )

@router.get("/resume/download", response_model=JobResumeDownloadResponse)
def download_resume(
    current_user: User = Depends(get_current_user),
):
    """
    Download the latest uploaded resume for the current user.
    """
    resume_path = _get_latest_resume_path(current_user.id)
    if resume_path is None:
        raise HTTPException(status_code=404, detail="Resume not found")
    uploaded_at = datetime.datetime.fromtimestamp(
        resume_path.stat().st_mtime,
        tz=datetime.timezone.utc,
    )
    return FileResponse(
        path=resume_path,
        filename=resume_path.name,
        headers={"X-Upload-Time": uploaded_at.isoformat()},
    )

@router.post("/jobs/{job_id}/match", response_model=JobMatchResponse)
def match_resume_to_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Match the latest uploaded resume against a job description.
    """
    job = db.scalars(select(Job).where(Job.id == job_id)).one_or_none()
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found")

    scoring = db.scalars(
        select(UserJobScoring).where(
            UserJobScoring.user_id == current_user.id,
            UserJobScoring.job_id == job_id,
        )
    ).one_or_none()
    now = datetime.datetime.now(datetime.timezone.utc)
    if scoring is not None:
        scored_at = scoring.timestamp
        if scored_at.tzinfo is None:
            scored_at = scored_at.replace(tzinfo=datetime.timezone.utc)
        if now - scored_at < datetime.timedelta(minutes=15):
            return JobMatchResponse(
                job_id=job_id,
                match_score=scoring.match_score,
                hire_score=scoring.hire_score,
                interest_score=scoring.interest_score,
                timestamp=scoring.timestamp,
            )

    resume_path = _get_latest_resume_path(current_user.id)
    if resume_path is None:
        raise HTTPException(status_code=404, detail="Resume not found")

    resume_text = _extract_resume_text(resume_path)
    if not resume_text:
        raise HTTPException(status_code=400, detail="Resume content is empty")

    try:
        scores = get_job_scores(resume_text, job.description)
    except ValueError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc

    if scoring is None:
        scoring = UserJobScoring(
            user_id=current_user.id,
            job_id=job_id,
            match_score=scores["match_score"],
            hire_score=scores["hire_score"],
            interest_score=scores["interest_score"],
            timestamp=now,
        )
        db.add(scoring)
    else:
        scoring.match_score = scores["match_score"]
        scoring.hire_score = scores["hire_score"]
        scoring.interest_score = scores["interest_score"]
        scoring.timestamp = now

    db.commit()
    return JobMatchResponse(
        job_id=job_id,
        match_score=scoring.match_score,
        hire_score=scoring.hire_score,
        interest_score=scoring.interest_score,
        timestamp=scoring.timestamp,
    )
