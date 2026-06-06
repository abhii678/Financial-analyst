from app import db
from datetime import datetime

class Report(db.Model):
    __tablename__ = 'reports'
    
    id = db.Column(db.String(50), primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.id'), nullable=False, index=True)
    title = db.Column(db.String(200), nullable=False)
    report_type = db.Column(db.String(50), nullable=False)  # portfolio_performance, market_analysis, etc.
    status = db.Column(db.String(20), default='generating')  # generating, completed, failed
    portfolio_id = db.Column(db.String(50), db.ForeignKey('portfolios.id'))
    date_range_start = db.Column(db.Date)
    date_range_end = db.Column(db.Date)
    file_path = db.Column(db.String(500))
    file_size = db.Column(db.BigInteger)
    page_count = db.Column(db.Integer)
    sections = db.Column(db.JSON)  # Array of section names
    ai_insights = db.Column(db.Boolean, default=True)
    error_message = db.Column(db.Text)
    generated_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'report_type': self.report_type,
            'status': self.status,
            'portfolio_id': self.portfolio_id,
            'date_range': {
                'start': self.date_range_start.isoformat() if self.date_range_start else None,
                'end': self.date_range_end.isoformat() if self.date_range_end else None,
            },
            'file_size': self.file_size,
            'page_count': self.page_count,
            'sections': self.sections,
            'ai_insights': self.ai_insights,
            'generated_at': self.generated_at.isoformat() if self.generated_at else None,
        }
