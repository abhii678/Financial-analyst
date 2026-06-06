from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.api import bp
from app.models import AnalysisConversation, AIInteraction
from app.services.ai_service import AIService
from app import db
from datetime import datetime
import uuid

ai_service = AIService()

@bp.route('/ai/conversations', methods=['GET'])
@jwt_required()
def get_conversations():
    """Get user's AI conversations"""
    user_id = get_jwt_identity()
    conversations = AnalysisConversation.query.filter_by(user_id=user_id)\
        .order_by(AnalysisConversation.updated_at.desc()).all()
    
    return jsonify({
        'conversations': [c.to_dict() for c in conversations]
    })

@bp.route('/ai/conversations', methods=['POST'])
@jwt_required()
def create_conversation():
    """Create a new conversation"""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    conversation = AnalysisConversation(
        id=f"conv-{uuid.uuid4()}",
        user_id=user_id,
        title=data.get('title', 'New Conversation')
    )
    
    db.session.add(conversation)
    db.session.commit()
    
    return jsonify(conversation.to_dict()), 201

@bp.route('/ai/conversations/<conversation_id>/messages', methods=['POST'])
@jwt_required()
def send_message(conversation_id):
    """Send a message to AI analyst"""
    user_id = get_jwt_identity()
    conversation = AnalysisConversation.query.filter_by(
        id=conversation_id,
        user_id=user_id
    ).first_or_404()
    
    data = request.get_json()
    question = data.get('question')
    
    if not question:
        return jsonify({'error': 'Question is required'}), 400
    
    # Get conversation history
    previous_interactions = AIInteraction.query.filter_by(
        conversation_id=conversation_id
    ).order_by(AIInteraction.created_at.desc()).limit(10).all()
    
    # Generate AI response
    start_time = datetime.now()
    response = ai_service.generate_response(
        question=question,
        user_id=user_id,
        conversation_history=[i.to_dict() for i in reversed(previous_interactions)]
    )
    response_time = (datetime.now() - start_time).total_seconds()
    
    # Save interaction
    interaction = AIInteraction(
        id=f"interaction-{uuid.uuid4()}",
        conversation_id=conversation_id,
        user_question=question,
        ai_response=response.get('response', ''),
        reasoning_chain=response.get('reasoning_chain', []),
        data_citations=response.get('data_citations', []),
        confidence_score=response.get('confidence_score', 0.8),
        response_time=response_time
    )
    
    db.session.add(interaction)
    conversation.updated_at = datetime.utcnow()
    db.session.commit()
    
    return jsonify(interaction.to_dict()), 201
