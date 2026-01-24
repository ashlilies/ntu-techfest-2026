import time
from sqlalchemy.orm import sessionmaker
from backend.app.config.db import engine
from backend.app.services.auth import cleanup_expired_tokens

# Create a synchronous session factory
SessionLocal = sessionmaker(bind=engine)

CLEANUP_INTERVAL_SECONDS = 86400

def periodic_cleanup():
    """
    Run cleanup periodically (e.g., every 24 hours) using a synchronous session.
    """
    while True:
        db = SessionLocal()
        try:
            print(f"Cleaning up expired tokens, next cleanup in {CLEANUP_INTERVAL_SECONDS} seconds\n")
            cleanup_expired_tokens(db)
        finally:
            db.close()
        time.sleep(CLEANUP_INTERVAL_SECONDS)  # Sleep for 24 hours
