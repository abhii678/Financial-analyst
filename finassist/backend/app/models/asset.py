from app import db
from datetime import datetime

class Asset(db.Model):
    __tablename__ = 'assets'
    
    id = db.Column(db.String(50), primary_key=True)
    symbol = db.Column(db.String(20), unique=True, nullable=False, index=True)
    exchange = db.Column(db.String(20), nullable=False)
    asset_type = db.Column(db.String(20), default='stock')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    market_data = db.relationship('MarketData', backref='asset', lazy='dynamic', cascade='all, delete-orphan')
    indicators = db.relationship('Indicator', backref='asset', lazy='dynamic', cascade='all, delete-orphan')
    holdings = db.relationship('Holding', backref='asset', lazy='dynamic')
    transactions = db.relationship('Transaction', backref='asset', lazy='dynamic')
    
    def to_dict(self):
        return {
            'id': self.id,
            'symbol': self.symbol,
            'exchange': self.exchange,
            'asset_type': self.asset_type,
        }

class Stock(Asset):
    __tablename__ = 'stocks'
    
    asset_id = db.Column(db.String(50), db.ForeignKey('assets.id'), primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    sector = db.Column(db.String(50))
    industry = db.Column(db.String(100))
    market_cap = db.Column(db.BigInteger)
    pe_ratio = db.Column(db.Float)
    dividend_yield = db.Column(db.Float)
    beta = db.Column(db.Float)
    
    def to_dict(self):
        base = super().to_dict()
        base.update({
            'name': self.name,
            'sector': self.sector,
            'industry': self.industry,
            'market_cap': self.market_cap,
            'pe_ratio': self.pe_ratio,
            'dividend_yield': self.dividend_yield,
            'beta': self.beta,
        })
        return base

class MarketData(db.Model):
    __tablename__ = 'market_data'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    asset_id = db.Column(db.String(50), db.ForeignKey('assets.id'), nullable=False, index=True)
    data_source_id = db.Column(db.String(50), db.ForeignKey('data_sources.id'), nullable=False)
    date = db.Column(db.Date, nullable=False, index=True)
    open = db.Column(db.Numeric(10, 2), nullable=False)
    high = db.Column(db.Numeric(10, 2), nullable=False)
    low = db.Column(db.Numeric(10, 2), nullable=False)
    close = db.Column(db.Numeric(10, 2), nullable=False)
    volume = db.Column(db.BigInteger, nullable=False)
    adjusted_close = db.Column(db.Numeric(10, 2))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    __table_args__ = (
        db.Index('idx_market_data_asset_date', 'asset_id', 'date'),
    )
    
    def to_dict(self):
        return {
            'id': self.id,
            'asset_id': self.asset_id,
            'date': self.date.isoformat() if self.date else None,
            'open': float(self.open) if self.open else None,
            'high': float(self.high) if self.high else None,
            'low': float(self.low) if self.low else None,
            'close': float(self.close) if self.close else None,
            'volume': self.volume,
            'adjusted_close': float(self.adjusted_close) if self.adjusted_close else None,
        }

class Indicator(db.Model):
    __tablename__ = 'indicators'
    
    id = db.Column(db.String(50), primary_key=True)
    asset_id = db.Column(db.String(50), db.ForeignKey('assets.id'), nullable=False, index=True)
    indicator_type = db.Column(db.String(50), nullable=False)  # RSI, MACD, SMA, etc.
    value = db.Column(db.Numeric(10, 4), nullable=False)
    parameters = db.Column(db.JSON)  # Store indicator parameters
    calculated_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'asset_id': self.asset_id,
            'indicator_type': self.indicator_type,
            'value': float(self.value) if self.value else None,
            'parameters': self.parameters,
            'calculated_at': self.calculated_at.isoformat() if self.calculated_at else None,
        }
