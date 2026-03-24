from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.database import Base
import enum

class SubStatus(str, enum.Enum):
    ACTIVE = "ACTIVE"
    PAUSED = "PAUSED"
    CANCELLED = "CANCELLED"

class Subscription(Base):
    __tablename__ = "subscriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False, index=True)
    cost = Column(Float, nullable=False)
    category = Column(String(100), nullable=False)
    renewal_date = Column(DateTime, nullable=False)
    status = Column(Enum(SubStatus), default=SubStatus.ACTIVE)

    owner = relationship("User", back_populates="subscriptions")
    price_history = relationship("PriceTracking", back_populates="subscription", cascade="all, delete-orphan")
