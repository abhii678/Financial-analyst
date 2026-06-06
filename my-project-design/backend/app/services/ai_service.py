import os
import openai
from typing import List, Optional, Dict
from app.core.config import get_settings
from app.schemas.ai import ChatMessage, ChatResponse
from app.services.stock_service import stock_service

settings = get_settings()

class AIService:
    def __init__(self):
        self.client = openai.AsyncOpenAI(
            base_url="https://openrouter.ai/api/v1",
            api_key=settings.openrouter_api_key,
        )
        # Default model
        self.model = "anthropic/claude-3-haiku" 

    async def chat(self, message: str, history: List[ChatMessage], context: Optional[Dict] = None) -> ChatResponse:
        try:
            # Construct system prompt with financial context
            system_prompt = """You are an advanced AI Financial Analyst for Design OS. 
            Your goal is to provide accurate, data-driven financial insights and market analysis.
            
            You have access to real-time market data. when the user asks about specific stocks, 
            analyze their performance based on provided context or general knowledge if context is missing.
            
            Keep responses professional, concise, and focused on financial data.
            """
            
            messages = [{"role": "system", "content": system_prompt}]
            
            # Add history
            for msg in history:
                messages.append({"role": msg.role, "content": msg.content})
                
            # Add current message
            messages.append({"role": "user", "content": message})
            
            # TODO: In the future, we can add function calling here to fetch stock data dynamically
            # For now, we will just respond.
            
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.7,
            )
            
            content = response.choices[0].message.content
            
            return ChatResponse(
                response=content,
                conversation_id="temp-id" # Implement actual ID later
            )
            
        except Exception as e:
            print(f"AI Service Error: {e}")
            return ChatResponse(response="I apologize, but I am currently unable to process your request due to a service error. Please try again later.")

ai_service = AIService()
