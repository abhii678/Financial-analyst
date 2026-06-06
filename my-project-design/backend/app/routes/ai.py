from fastapi import APIRouter, Depends, HTTPException, status
from app.schemas.ai import ChatRequest
from app.services.ai_service import ai_service

router = APIRouter(
    prefix="/api/ai",
    tags=["AI Analyst"]
)

@router.post("/chat")
async def chat(request: ChatRequest):
    try:
        response = await ai_service.chat(
            message=request.message,
            history=request.conversation_history,
            context=request.context
        )
        return response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )
