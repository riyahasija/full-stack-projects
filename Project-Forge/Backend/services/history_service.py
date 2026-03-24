from datetime import datetime, timezone
from bson import ObjectId
from database.connection import get_db

async def save_prompt(original: str, optimized: str, score: float, task_type: str):
    db = get_db()
    doc = {
        "original_prompt": original,
        "optimized_prompt": optimized,
        "score": score,
        "task_type": task_type,
        "timestamp": datetime.now(timezone.utc),
    }
    result = await db.prompts.insert_one(doc)
    return str(result.inserted_id)

async def get_history(limit: int = 20):
    db = get_db()
    cursor = db.prompts.find().sort("timestamp", -1).limit(limit)
    items = []
    async for doc in cursor:
        items.append({
            "id": str(doc["_id"]),
            "original_prompt": doc["original_prompt"],
            "optimized_prompt": doc["optimized_prompt"],
            "score": doc["score"],
            "task_type": doc.get("task_type", "general"),
            "timestamp": doc["timestamp"].isoformat(),
        })
    return items

async def delete_prompt(prompt_id: str):
    db = get_db()
    result = await db.prompts.delete_one({"_id": ObjectId(prompt_id)})
    return result.deleted_count > 0
