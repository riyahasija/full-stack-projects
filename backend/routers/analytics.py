from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from models.subscription import Subscription
from models.user import User
from routers.auth import get_current_user
from datetime import datetime
from calendar import monthrange

router = APIRouter()

@router.get("/dashboard")
def get_dashboard_analytics(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # Total monthly spending (active subs only)
    monthly_spending = db.query(func.sum(Subscription.cost)).filter(
        Subscription.user_id == current_user.id,
        Subscription.status == "ACTIVE"
    ).scalar() or 0.0

    annual_spending = monthly_spending * 12

    # Category distribution
    categories_raw = db.query(Subscription.category, func.sum(Subscription.cost)).filter(
        Subscription.user_id == current_user.id,
        Subscription.status == "ACTIVE"
    ).group_by(Subscription.category).all()
    
    category_distribution = {cat: cost for cat, cost in categories_raw}

    # Upcoming renewals (next 30 days)
    today = datetime.utcnow()
    # Very simple logic for demo: just finding next renewals by checking all active subs.
    # In reality, it involves recurring dates logic. Here we just take the nearest ones.
    upcoming_raw = db.query(Subscription).filter(
        Subscription.user_id == current_user.id,
        Subscription.status == "ACTIVE"
    ).order_by(Subscription.renewal_date.asc()).limit(5).all()

    upcoming_renewals = [
        {
            "id": sub.id, 
            "name": sub.name, 
            "cost": sub.cost, 
            "date": sub.renewal_date.isoformat()
        } 
        for sub in upcoming_raw
    ]

    return {
        "monthly_spending": monthly_spending,
        "annual_spending": annual_spending,
        "category_distribution": category_distribution,
        "upcoming_renewals": upcoming_renewals
    }
