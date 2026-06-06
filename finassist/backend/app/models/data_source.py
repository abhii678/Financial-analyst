from app import db
from datetime import datetime

class DataSource(db.Model):
    __tablename__ = 'data_sources'
    
    id = db.Column(db.String(50), primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    provider = db.Column(db.String(50), nullable=False)
    api_endpoint = db.Column(db.String(255), nullable=False)
    status = db.Column(db.String(20), default='active')  # active, inactive, error
    api_key = db.Column(db.String(255))  # Encrypted in production
    rate_limit_per_minute = db.Column(db.Integer, default=60)
    rate_limit_per_day = db.Column(db.Integer)
    last_sync_time = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    market_data = db.relationship('MarketData', backref='data_source', lazy='dynamic')
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'provider': self.provider,
            'api_endpoint': self.api_endpoint,
            'status': self.status,
            'rate_limit_per_minute': self.rate_limit_per_minute,
            'rate_limit_per_day': self.rate_limit_per_day,
            'last_sync_time': self.last_sync_time.isoformat() if self.last_sync_time else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }
