from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.api import bp
from app.models import Report
from app.services.report_service import ReportService
from app import db
from datetime import datetime
import uuid

report_service = ReportService()

@bp.route('/reports', methods=['GET'])
@jwt_required()
def get_reports():
    """Get user's reports"""
    user_id = get_jwt_identity()
    reports = Report.query.filter_by(user_id=user_id)\
        .order_by(Report.generated_at.desc()).all()
    
    return jsonify({
        'reports': [r.to_dict() for r in reports]
    })

@bp.route('/reports', methods=['POST'])
@jwt_required()
def generate_report():
    """Generate a new report"""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    report = Report(
        id=f"report-{uuid.uuid4()}",
        user_id=user_id,
        title=data.get('title'),
        report_type=data.get('report_type'),
        portfolio_id=data.get('portfolio_id'),
        date_range_start=datetime.fromisoformat(data.get('date_range', {}).get('start')) if data.get('date_range') else None,
        date_range_end=datetime.fromisoformat(data.get('date_range', {}).get('end')) if data.get('date_range') else None,
        sections=data.get('sections', []),
        ai_insights=data.get('ai_insights', True),
        status='generating'
    )
    
    db.session.add(report)
    db.session.commit()
    
    # Generate report asynchronously (would use Celery in production)
    # For now, mark as completed
    report.status = 'completed'
    report.generated_at = datetime.utcnow()
    db.session.commit()
    
    return jsonify(report.to_dict()), 201

@bp.route('/reports/<report_id>/download', methods=['GET'])
@jwt_required()
def download_report(report_id):
    """Download a report PDF"""
    user_id = get_jwt_identity()
    report = Report.query.filter_by(id=report_id, user_id=user_id).first_or_404()
    
    if report.status != 'completed' or not report.file_path:
        return jsonify({'error': 'Report not ready'}), 404
    
    # Return file path or stream file
    return jsonify({'file_url': f'/api/reports/{report_id}/file'})
