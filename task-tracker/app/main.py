from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base,engine
from app.models import Task
from app.routers.tasks import router as tasks_router

#create database tables if they do not exist
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Task Tracker API",
    description="Backend API for student projects",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return{
        "message":"Task Tracker API is running"
    }
app.include_router(tasks_router)