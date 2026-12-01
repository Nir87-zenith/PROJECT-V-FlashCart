from typing import Literal
from pydantic import BaseModel,ConfigDict,Field


TaskStatus=Literal["pending","in_progress","completed"]
class TaskCreate(BaseModel):
    title: str=Field(min_length=3,max_length=100)
    description: str=Field(min_length=3,max_length=500)
    status: TaskStatus="pending"
class TaskUpdate(BaseModel):
    title: str| None =Field(default=None,min_length=3,max_length=100)
    description: str | None=Field(default=None,min_length=3,max_length=500)
    status: TaskStatus | None=None
class Task(BaseModel):
    model_config=ConfigDict(
        from_attributes=True
    )
    id:int
    title: str
    description: str
    status:TaskStatus
