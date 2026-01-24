from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session
from backend.app.utils.getenv import getenv

# Get the database connection string from environment variables
DB_CONNECTION_STRING = getenv("DB_CONNECTION_STRING")

# Set up the SQLAlchemy engine and session
engine = create_engine(DB_CONNECTION_STRING)
SessionLocal = scoped_session(sessionmaker(
    autocommit=False, autoflush=False, bind=engine))

# Dependency to get a database session (for Dependency Injection)
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
