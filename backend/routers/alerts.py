from fastapi import APIRouter, Depends, BackgroundTasks
from sqlalchemy.orm import Session
from app.database import get_db
from models.alert import Alert
from models.user import User
from routers.auth import get_current_user
from typing import List
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class AlertResponse(BaseModel):
    id: int
    subscription_id: int = None
    alert_type: str
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True

@router.get("/", response_model=List[AlertResponse])
def get_alerts(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    alerts = db.query(Alert).filter(Alert.user_id == current_user.id).order_by(Alert.created_at.desc()).all()
    return alerts

@router.put("/{alert_id}/read")
def mark_alert_read(
    alert_id: int,
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    alert = db.query(Alert).filter(Alert.id == alert_id, Alert.user_id == current_user.id).first()
    if alert:
        alert.is_read = True
        db.commit()
    return {"message": "Alert marked as read"}

@router.post("/simulate_price_drop")
def simulate_price_drop(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # This endpoint is purely for simulation as requested in the task
    from models.subscription import Subscription
    sub = db.query(Subscription).filter(Subscription.user_id == current_user.id).first()
    
    if not sub:
        return {"message": "No subscriptions to simulate drop."}
        
    old_price = sub.cost
    new_price = round(sub.cost * 0.9, 2)
    sub.cost = new_price
    
    alert = Alert(
        user_id=current_user.id,
        subscription_id=sub.id,
        alert_type="PRICE_DROP",
        message=f"Price dropped for {sub.name} from ${old_price} to ${new_price}!",
        is_read=False
    )
    db.add(alert)
    db.commit()
    return {"message": f"Simulated price drop for {sub.name}", "new_price": new_price}
