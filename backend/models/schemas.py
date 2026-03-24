from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: Optional[str] = None # Optional for OAuth

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    oauth_provider: Optional[str]

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class SubscriptionBase(BaseModel):
    name: str
    cost: float
    category: str
    renewal_date: datetime
    status: str

class SubscriptionCreate(SubscriptionBase):
    pass

class SubscriptionUpdate(BaseModel):
    name: Optional[str] = None
    cost: Optional[float] = None
    category: Optional[str] = None
    renewal_date: Optional[datetime] = None
    status: Optional[str] = None

class SubscriptionResponse(SubscriptionBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
