from fastapi import APIRouter, HTTPException
from services.history_service import get_history, delete_prompt

router = APIRouter()

@router.get("/prompt-history")
async def history(limit: int = 20):
    try:
        items = await get_history(limit=min(limit, 100))
        return {"history": items, "count": len(items)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/prompt-history/{prompt_id}")
async def delete(prompt_id: str):
    try:
        deleted = await delete_prompt(prompt_id)
        if not deleted:
            raise HTTPException(status_code=404, detail="Prompt not found")
        return {"message": "Deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
