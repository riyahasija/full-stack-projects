from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from models.budget import Budget
from models.user import User
from routers.auth import get_current_user
from pydantic import BaseModel
from sqlalchemy import func
from models.subscription import Subscription

router = APIRouter()

class BudgetRequest(BaseModel):
    monthly_limit: float

class BudgetResponse(BaseModel):
    id: int
    user_id: int
    monthly_limit: float
    total_spent: float
    remaining: float
    status: str

    class Config:
        from_attributes = True

@router.get("/", response_model=BudgetResponse)
def get_budget_status(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    budget = db.query(Budget).filter(Budget.user_id == current_user.id).first()
    
    # Calculate spending
    total_spent_query = db.query(func.sum(Subscription.cost)).filter(
        Subscription.user_id == current_user.id,
        Subscription.status == "ACTIVE"
    ).scalar()
    
    total_spent = total_spent_query or 0.0
    
    if not budget:
        return BudgetResponse(id=0, user_id=current_user.id, monthly_limit=0.0, total_spent=total_spent, remaining=0.0, status="NOT_SET")
    
    remaining = budget.monthly_limit - total_spent
    status = "EXCEEDED" if remaining < 0 else "WARNING" if remaining < (budget.monthly_limit * 0.2) else "OK"
    
    return BudgetResponse(
        id=budget.id, 
        user_id=budget.user_id, 
        monthly_limit=budget.monthly_limit, 
        total_spent=total_spent, 
        remaining=remaining, 
        status=status
    )

@router.post("/")
def set_budget(
    budget_req: BudgetRequest,
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    budget = db.query(Budget).filter(Budget.user_id == current_user.id).first()
    if budget:
        budget.monthly_limit = budget_req.monthly_limit
    else:
        budget = Budget(user_id=current_user.id, monthly_limit=budget_req.monthly_limit)
        db.add(budget)
    db.commit()
    db.refresh(budget)
    return {"message": "Budget updated successfully", "budget": budget.monthly_limit}
