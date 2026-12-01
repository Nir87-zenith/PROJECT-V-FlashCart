from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base
# Represents the tasks table in the database
class Task(Base):
    __tablename__ = "tasks"

    # Primary key
    id: Mapped[int] = mapped_column(
        primary_key=True,
        autoincrement=True
    )

    # Task title column
    title: Mapped[str] = mapped_column(
        String(100)
    )
 # Task description column
    description: Mapped[str] = mapped_column(
        String(500)
    )
    # Task status column
    status: Mapped[str] = mapped_column(
        String(20)
    )