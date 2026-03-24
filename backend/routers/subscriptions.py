from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from models.subscription import Subscription
from models.schemas import SubscriptionCreate, SubscriptionResponse, SubscriptionUpdate
from models.user import User
from routers.auth import get_current_user

router = APIRouter()

@router.get("/", response_model=List[SubscriptionResponse])
def get_subscriptions(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user),
    sort_by: str = "renewal_date",
    category: str = None
):
    query = db.query(Subscription).filter(Subscription.user_id == current_user.id)
    if category:
        query = query.filter(Subscription.category == category)
    
    if sort_by == "price":
        query = query.order_by(Subscription.cost.desc())
    elif sort_by == "category":
        query = query.order_by(Subscription.category)
    else:
        query = query.order_by(Subscription.renewal_date)
        
    return query.all()

@router.post("/", response_model=SubscriptionResponse)
def create_subscription(
    sub: SubscriptionCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    new_sub = Subscription(**sub.dict(), user_id=current_user.id)
    db.add(new_sub)
    db.commit()
    db.refresh(new_sub)
    return new_sub

@router.put("/{sub_id}", response_model=SubscriptionResponse)
def update_subscription(
    sub_id: int, 
    sub_update: SubscriptionUpdate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    db_sub = db.query(Subscription).filter(Subscription.id == sub_id, Subscription.user_id == current_user.id).first()
    if not db_sub:
        raise HTTPException(status_code=404, detail="Subscription not found")
    
    update_data = sub_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_sub, key, value)
        
    db.commit()
    db.refresh(db_sub)
    return db_sub

@router.delete("/{sub_id}")
def delete_subscription(
    sub_id: int, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    db_sub = db.query(Subscription).filter(Subscription.id == sub_id, Subscription.user_id == current_user.id).first()
    if not db_sub:
        raise HTTPException(status_code=404, detail="Subscription not found")
    db.delete(db_sub)
    db.commit()
    return {"detail": "Subscription deleted successfully"}
