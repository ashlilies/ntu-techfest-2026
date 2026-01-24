from dotenv import load_dotenv
print("Loading dotenv")
load_dotenv(verbose=True)

from contextlib import asynccontextmanager
import threading
from fastapi import FastAPI
from backend.app.config.periodic_cleanup import periodic_cleanup
from backend.app.routers import auth
from backend.app.routers import job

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

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(job.router, prefix="/job", tags=["Job Management"])
