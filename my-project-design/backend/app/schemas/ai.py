from pydantic import BaseModel
from typing import List, Optional, Dict


class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    message: str
    conversation_history: List[ChatMessage] = []
    context: Optional[Dict] = None


class ChatResponse(BaseModel):
    response: str
    conversation_id: Optional[str] = None
