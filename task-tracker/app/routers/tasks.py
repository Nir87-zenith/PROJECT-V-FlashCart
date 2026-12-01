from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    Response,
    status
)

from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Task as TaskModel
from app.schemas import Task, TaskCreate, TaskUpdate


router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)


# GET ALL TASKS
@router.get("/", response_model=list[Task])
def get_tasks(
    search: str | None = None,
    task_status: str | None = Query(
        default=None,
        alias="status"
    ),
    limit: int = Query(
        default=10,
        ge=1,
        le=100
    ),
    db: Session = Depends(get_db)
):
    query = db.query(TaskModel)

    if search:
        query = query.filter(
            TaskModel.title.ilike(
                f"%{search}%"
            )
        )

    if task_status:
        query = query.filter(
            TaskModel.status == task_status
        )

    return query.limit(limit).all()


# GET ONE TASK
@router.get("/{task_id}", response_model=Task)
def get_task(
    task_id: int,
    db: Session = Depends(get_db)
):
    task = (
        db.query(TaskModel)
        .filter(TaskModel.id == task_id)
        .first()
    )

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    return task


# CREATE TASK
@router.post(
    "/",
    response_model=Task,
    status_code=status.HTTP_201_CREATED
)
def create_task(
    task: TaskCreate,
    db: Session = Depends(get_db)
):
    new_task = TaskModel(
        title=task.title,
        description=task.description,
        status=task.status
    )

    # Add new record to the database session
    db.add(new_task)

    # Save the new record permanently
    db.commit()

    # Get the generated ID and latest database values
    db.refresh(new_task)

    return new_task


# PUT - REPLACE TASK
@router.put(
    "/{task_id}",
    response_model=Task
)
def replace_task(
    task_id: int,
    updated_task: TaskCreate,
    db: Session = Depends(get_db)
):
    task = (
        db.query(TaskModel)
        .filter(TaskModel.id == task_id)
        .first()
    )

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    task.title = updated_task.title
    task.description = updated_task.description
    task.status = updated_task.status

    # Save the update
    db.commit()

    db.refresh(task)

    return task


# PATCH - PARTIAL UPDATE
@router.patch(
    "/{task_id}",
    response_model=Task
)
def update_task(
    task_id: int,
    updates: TaskUpdate,
    db: Session = Depends(get_db)
):
    task = (
        db.query(TaskModel)
        .filter(TaskModel.id == task_id)
        .first()
    )

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    changes = updates.model_dump(
        exclude_unset=True
    )

    for field, value in changes.items():
        setattr(task, field, value)

    # Save the partial update
    db.commit()

    db.refresh(task)

    return task


# DELETE TASK
@router.delete(
    "/{task_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_task(
    task_id: int,
    db: Session = Depends(get_db)
):
    task = (
        db.query(TaskModel)
        .filter(TaskModel.id == task_id)
        .first()
    )

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Delete the record
    db.delete(task)

    # Save the deletion
    db.commit()

    return Response(
        status_code=status.HTTP_204_NO_CONTENT)