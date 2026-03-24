from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class PromptRequest(BaseModel):
    original_prompt: str = Field(..., min_length=5, max_length=4000)
    task_type: str = Field(default="general")

class ScoreBreakdown(BaseModel):
    clarity: float
    specificity: float
    context: float
    constraints: float
    output_format: float
    overall: float

class OptimizationResult(BaseModel):
    original_prompt: str
    optimized_prompt: str
    analysis: str
    improvements: List[str]
    score: ScoreBreakdown

class PromptHistoryItem(BaseModel):
    id: Optional[str] = None
    original_prompt: str
    optimized_prompt: str
    score: float
    task_type: str
    timestamp: datetime
