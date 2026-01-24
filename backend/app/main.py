from dotenv import load_dotenv
print("Loading dotenv")
load_dotenv(verbose=True)

from contextlib import asynccontextmanager
import threading
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.config.periodic_cleanup import periodic_cleanup
from backend.app.routers import auth
from backend.app.routers import job
from backend.app.routers.admin import job as admin_job, administration


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Run tasks on startup
    cleanup_thread = threading.Thread(target=periodic_cleanup, daemon=True)
    cleanup_thread.start()
    yield
    # Clean up after app exits

app = FastAPI(
    title="TechFest 2026 Team 84 Backend",
    description="Job Searching App API",
    version="0.9",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(job.router, prefix="/job", tags=["Job Management"])
app.include_router(admin_job.router, prefix="/admin/job", tags=["Job Management (Admin)"])
app.include_router(administration.router, prefix="/admin/administration", tags=["Administration"])
