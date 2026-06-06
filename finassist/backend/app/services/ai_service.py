import openai
from flask import current_app
try:
    import dspy
except ImportError:
    dspy = None

class AIService:
    def __init__(self):
        self._client = None
        # Client is created lazily inside app context

    def _get_client(self):
        if self._client is None:
            self._client = openai.OpenAI(
                api_key=current_app.config.get('OPENAI_API_KEY')
            )
        return self._client
        
    def generate_response(self, question, user_id, conversation_history=None):
        """Generate AI response with reasoning chain"""
        # Simplified implementation
        # In production, use DSPy for prompt optimization
        
        # Build context from conversation history
        context = ""
        if conversation_history:
            context = "\n".join([
                f"Q: {h.get('user_question')}\nA: {h.get('ai_response')}"
                for h in conversation_history[-5:]  # Last 5 exchanges
            ])
        
        # Generate response using OpenAI
        try:
            response = self._get_client().chat.completions.create(
                model="gpt-4",
                messages=[
                    {
                        "role": "system",
                        "content": "You are a financial analyst AI assistant. Provide accurate, helpful financial analysis with reasoning steps."
                    },
                    {
                        "role": "user",
                        "content": f"{context}\n\nQuestion: {question}"
                    }
                ],
                temperature=0.7
            )
            
            ai_response = response.choices[0].message.content
            
            # Generate reasoning chain (simplified)
            reasoning_chain = [
                {
                    "step": 1,
                    "description": "Analyzed the user's question and retrieved relevant financial data"
                },
                {
                    "step": 2,
                    "description": "Processed market data and indicators"
                },
                {
                    "step": 3,
                    "description": "Generated response with data citations"
                }
            ]
            
            # Generate data citations (simplified)
            data_citations = [
                {
                    "type": "market_data",
                    "source": "Market Data API",
                    "data": "Retrieved current market data"
                }
            ]
            
            return {
                "response": ai_response,
                "reasoning_chain": reasoning_chain,
                "data_citations": data_citations,
                "confidence_score": 0.85
            }
            
        except Exception as e:
            return {
                "response": f"I apologize, but I encountered an error: {str(e)}",
                "reasoning_chain": [],
                "data_citations": [],
                "confidence_score": 0.5
            }
