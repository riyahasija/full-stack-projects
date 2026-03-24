from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from models import user, subscription, alert, budget, price_tracking
from routers import auth, subscriptions, alerts, analytics, budget_router, export

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SubNotify API",
    description="Subscription Manager Backend"
)

# CORS configuration (allow all for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allows React on 3000, 3001, Vite, etc.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(subscriptions.router, prefix="/api/subscriptions", tags=["subscriptions"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["alerts"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["analytics"])
app.include_router(budget_router.router, prefix="/api/budget", tags=["budget"])
app.include_router(export.router, prefix="/api/export", tags=["export"])

@app.get("/")
def read_root():
    return {"message": "Welcome to SubNotify API"}

