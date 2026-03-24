from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from database.connection import connect_db, close_db
from routers import prompt_router, history_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_db()
    yield
    await close_db()

app = FastAPI(
    title="PromptForge API",
    description="AI-powered prompt optimization engine",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",   # Vite dev server
        "http://localhost:3000",   # CRA dev server
        "https://your-app.vercel.app",  # Production (update this)
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prompt_router.router, prefix="/api", tags=["Optimization"])
app.include_router(history_router.router, prefix="/api", tags=["History"])

@app.get("/")
async def root():
    return {"message": "PromptForge API is running 🚀", "docs": "/docs"}

@app.get("/health")
async def health():
    return {"status": "ok"}
