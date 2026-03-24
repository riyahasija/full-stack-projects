from fastapi import APIRouter, HTTPException
from models.prompt_model import PromptRequest, OptimizationResult
from services.prompt_optimizer import optimize_prompt
from services.history_service import save_prompt

router = APIRouter()

VALID_TASK_TYPES = {"general", "coding", "research", "summarization", "creative_writing"}

@router.post("/optimize-prompt", response_model=OptimizationResult)
async def optimize(request: PromptRequest):
    if request.task_type not in VALID_TASK_TYPES:
        raise HTTPException(status_code=400, detail=f"Invalid task_type. Choose from: {VALID_TASK_TYPES}")

    try:
        result = await optimize_prompt(request.original_prompt, request.task_type)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI optimization failed: {str(e)}")

    # Save to MongoDB (fire and forget — don't fail if DB is down)
    try:
        await save_prompt(
            original=request.original_prompt,
            optimized=result["optimized_prompt"],
            score=result["score"].overall,
            task_type=request.task_type,
        )
    except Exception:
        pass  # DB save failure shouldn't block the response

    return OptimizationResult(
        original_prompt=request.original_prompt,
        optimized_prompt=result["optimized_prompt"],
        analysis=result["analysis"],
        improvements=result["improvements"],
        score=result["score"],
    )
