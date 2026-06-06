from flask import request, jsonify
from app.api import bp
from app.models import DataSource
from app import db
from datetime import datetime
import uuid

@bp.route('/data-sources', methods=['GET'])
def get_data_sources():
    """Get all data sources"""
    sources = DataSource.query.all()
    return jsonify({
        'data_sources': [s.to_dict() for s in sources]
    })

@bp.route('/data-sources/<source_id>/sync', methods=['POST'])
def trigger_sync(source_id):
    """Trigger data synchronization for a source"""
    # This would trigger a Celery task
    # For now, return success
    return jsonify({'message': 'Sync triggered', 'source_id': source_id}), 202
