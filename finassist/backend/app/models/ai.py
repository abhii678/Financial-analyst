from app import db
from datetime import datetime

class AnalysisConversation(db.Model):
    __tablename__ = 'analysis_conversations'
    
    id = db.Column(db.String(50), primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.id'), nullable=False, index=True)
    title = db.Column(db.String(200))
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    interactions = db.relationship('AIInteraction', backref='conversation', lazy='dynamic', cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'message_count': self.interactions.count(),
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
        }

class AIInteraction(db.Model):
    __tablename__ = 'ai_interactions'
    
    id = db.Column(db.String(50), primary_key=True)
    conversation_id = db.Column(db.String(50), db.ForeignKey('analysis_conversations.id'), nullable=False, index=True)
    user_question = db.Column(db.Text, nullable=False)
    ai_response = db.Column(db.Text, nullable=False)
    reasoning_chain = db.Column(db.JSON)  # Array of reasoning steps
    data_citations = db.Column(db.JSON)  # Array of data citations
    confidence_score = db.Column(db.Float)
    response_time = db.Column(db.Float)  # Seconds
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'conversation_id': self.conversation_id,
            'user_question': self.user_question,
            'ai_response': self.ai_response,
            'reasoning_chain': self.reasoning_chain,
            'data_citations': self.data_citations,
            'confidence_score': self.confidence_score,
            'response_time': self.response_time,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }
