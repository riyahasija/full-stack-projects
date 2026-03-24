import json
import re
from openai import AsyncOpenAI
from config import settings
from models.prompt_model import ScoreBreakdown

client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)

# SYSTEM_PROMPT with example to guide GPT
SYSTEM_PROMPT = """You are an expert prompt engineer. Your job is to analyze user prompts and improve them.

Given a user's prompt and task type, you must:
1. Analyze it for weaknesses (vagueness, missing context, no output format, etc.)
2. Rewrite it using prompt engineering best practices:
   - Add a clear role/persona if helpful
   - Specify the desired output format
   - Add relevant constraints
   - Provide context and audience info
   - Use clear, unambiguous language
3. Score the OPTIMIZED prompt on each dimension (0-10):
   - clarity: Is the goal unambiguous?
   - specificity: Enough detail and examples?
   - context: Background info provided?
   - constraints: Output boundaries defined?
   - output_format: Desired output structure specified?
4. List concrete improvements made

Return ONLY valid JSON in this exact format (no markdown, no extra text). Example:

{
  "analysis": "The original prompt lacked context and output format.",
  "optimized_prompt": "As an AI writing assistant, write a story about ...",
  "improvements": [
    "Added clear audience context",
    "Specified output format",
    "Clarified the role of AI"
  ],
  "scores": {
    "clarity": 7.0,
    "specificity": 6.5,
    "context": 8.0,
    "constraints": 7.5,
    "output_format": 8.0
  }
}"""

TASK_CONTEXT = {
    "general": "a general-purpose AI assistant task",
    "coding": "a software development / coding task",
    "research": "an academic research or information gathering task",
    "summarization": "a text summarization task",
    "creative_writing": "a creative writing task",
}


async def optimize_prompt(original_prompt: str, task_type: str) -> dict:
    if not original_prompt or not original_prompt.strip():
        return {
            "analysis": "",
            "optimized_prompt": "",
            "improvements": [],
            "score": ScoreBreakdown(
                clarity=0, specificity=0, context=0, constraints=0, output_format=0, overall=0
            ),
            "error": "Please provide a prompt to optimize"
        }

    task_desc = TASK_CONTEXT.get(task_type, "a general task")
    user_message = f"Task Type: {task_desc}\n\nUser's Prompt:\n{original_prompt}"

    try:
        response = await client.chat.completions.create(
            model="gpt-4o",
            temperature=0.7,  # higher = more creative / improvement suggestions
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_message},
            ],
        )

        raw = response.choices[0].message.content.strip()

        # Strip markdown code fences if present
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)

        # Fallback regex to extract JSON if GPT adds extra text
        match = re.search(r"\{.*\}", raw, re.DOTALL)
        if match:
            raw = match.group(0)
        else:
            raw = "{}"

        try:
            data = json.loads(raw)
        except json.JSONDecodeError:
            return {
                "analysis": "",
                "optimized_prompt": original_prompt,
                "improvements": ["Failed to parse JSON from GPT response."],
                "score": ScoreBreakdown(
                    clarity=0, specificity=0, context=0, constraints=0, output_format=0, overall=0
                ),
                "error": "JSON parsing failed"
            }

        # Ensure all keys exist and are numbers
        scores = data.get("scores", {})
        clarity = float(scores.get("clarity", 0))
        specificity = float(scores.get("specificity", 0))
        context_score = float(scores.get("context", 0))
        constraints = float(scores.get("constraints", 0))
        output_format = float(scores.get("output_format", 0))
        overall = round((clarity + specificity + context_score + constraints + output_format) / 5, 2)

        improvements = data.get("improvements") or ["No improvements suggested."]

        return {
            "analysis": data.get("analysis", ""),
            "optimized_prompt": data.get("optimized_prompt", original_prompt),
            "improvements": improvements,
            "score": ScoreBreakdown(
                clarity=clarity,
                specificity=specificity,
                context=context_score,
                constraints=constraints,
                output_format=output_format,
                overall=overall
            ),
            "error": None
        }

    except Exception as e:
        # Catch network / API / unexpected errors
        return {
            "analysis": "",
            "optimized_prompt": original_prompt,
            "improvements": ["Failed to call OpenAI API."],
            "score": ScoreBreakdown(
                clarity=0, specificity=0, context=0, constraints=0, output_format=0, overall=0
            ),
            "error": str(e)
        }
