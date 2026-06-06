from app import db
from datetime import datetime

class Portfolio(db.Model):
    __tablename__ = 'portfolios'
    
    id = db.Column(db.String(50), primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.id'), nullable=False, index=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    holdings = db.relationship('Holding', backref='portfolio', lazy='dynamic', cascade='all, delete-orphan')
    transactions = db.relationship('Transaction', backref='portfolio', lazy='dynamic', cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'description': self.description,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
        }

class Holding(db.Model):
    __tablename__ = 'holdings'
    
    id = db.Column(db.String(50), primary_key=True)
    portfolio_id = db.Column(db.String(50), db.ForeignKey('portfolios.id'), nullable=False, index=True)
    asset_id = db.Column(db.String(50), db.ForeignKey('assets.id'), nullable=False, index=True)
    quantity = db.Column(db.Numeric(10, 4), nullable=False)
    average_cost = db.Column(db.Numeric(10, 2), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    __table_args__ = (
        db.UniqueConstraint('portfolio_id', 'asset_id', name='unique_portfolio_asset'),
    )
    
    def to_dict(self, current_price=None):
        cost_basis = float(self.quantity) * float(self.average_cost)
        current_value = float(self.quantity) * current_price if current_price else cost_basis
        unrealized_gain = current_value - cost_basis
        unrealized_gain_percent = (unrealized_gain / cost_basis * 100) if cost_basis > 0 else 0
        
        return {
            'id': self.id,
            'portfolio_id': self.portfolio_id,
            'asset_id': self.asset_id,
            'quantity': float(self.quantity),
            'average_cost': float(self.average_cost),
            'cost_basis': cost_basis,
            'current_price': current_price,
            'current_value': current_value,
            'unrealized_gain': unrealized_gain,
            'unrealized_gain_percent': unrealized_gain_percent,
        }

class Transaction(db.Model):
    __tablename__ = 'transactions'
    
    id = db.Column(db.String(50), primary_key=True)
    portfolio_id = db.Column(db.String(50), db.ForeignKey('portfolios.id'), nullable=False, index=True)
    asset_id = db.Column(db.String(50), db.ForeignKey('assets.id'), nullable=False, index=True)
    type = db.Column(db.String(20), nullable=False)  # buy, sell, dividend, split, fee
    date = db.Column(db.Date, nullable=False, index=True)
    quantity = db.Column(db.Numeric(10, 4), nullable=False)
    price = db.Column(db.Numeric(10, 2), nullable=False)
    fees = db.Column(db.Numeric(10, 2), default=0)
    total_amount = db.Column(db.Numeric(10, 2), nullable=False)
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'portfolio_id': self.portfolio_id,
            'asset_id': self.asset_id,
            'type': self.type,
            'date': self.date.isoformat() if self.date else None,
            'quantity': float(self.quantity),
            'price': float(self.price),
            'fees': float(self.fees) if self.fees else 0,
            'total_amount': float(self.total_amount),
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }
