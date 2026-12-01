from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase,sessionmaker
#sqlite database file
DATABASE_URL="sqlite:///./tasks.db"
#creates the connection between fastAPI and SQLite
engine=create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread":False}
)
#creates database sessions
SessionLocal=sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)

#base class for database models
class Base(DeclarativeBase):
    pass


#provides a database session to API endpoints
def get_db():
    db=SessionLocal()

    try:
        yield db
    finally:
        db.close()