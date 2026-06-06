from flask import request, jsonify
from app.api import bp
from app.models import Stock, MarketData, Indicator
from app import db
from datetime import datetime, timedelta

@bp.route('/stocks', methods=['GET'])
def get_stocks():
    """Get list of stocks with current market data"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 50, type=int)
    sector = request.args.get('sector')
    search = request.args.get('search')
    
    query = db.session.query(Stock)
    
    if sector:
        query = query.filter(Stock.sector == sector)
    if search:
        query = query.filter(
            db.or_(
                Stock.symbol.ilike(f'%{search}%'),
                Stock.name.ilike(f'%{search}%')
            )
        )
    
    stocks = query.paginate(page=page, per_page=per_page, error_out=False)
    
    # Get latest prices for each stock
    result = []
    for stock in stocks.items:
        stock_dict = stock.to_dict()
        # Get latest market data
        latest_data = MarketData.query.filter_by(asset_id=stock.id)\
            .order_by(MarketData.date.desc()).first()
        if latest_data:
            stock_dict['current_price'] = float(latest_data.close)
            stock_dict['previous_close'] = float(latest_data.close)  # Simplified
            stock_dict['change'] = 0  # Calculate from previous day
            stock_dict['change_percent'] = 0
            stock_dict['volume'] = latest_data.volume
        result.append(stock_dict)
    
    return jsonify({
        'stocks': result,
        'total': stocks.total,
        'page': page,
        'per_page': per_page,
        'pages': stocks.pages
    })

@bp.route('/stocks/<symbol>', methods=['GET'])
def get_stock(symbol):
    """Get detailed stock information"""
    stock = Stock.query.filter_by(symbol=symbol.upper()).first_or_404()
    
    # Get historical data
    days = request.args.get('days', 365, type=int)
    end_date = datetime.now().date()
    start_date = end_date - timedelta(days=days)
    
    historical_data = MarketData.query.filter(
        MarketData.asset_id == stock.id,
        MarketData.date >= start_date,
        MarketData.date <= end_date
    ).order_by(MarketData.date).all()
    
    # Get indicators
    indicators = Indicator.query.filter_by(asset_id=stock.id)\
        .order_by(Indicator.calculated_at.desc()).limit(20).all()
    
    return jsonify({
        'stock': stock.to_dict(),
        'historical_data': [d.to_dict() for d in historical_data],
        'indicators': [i.to_dict() for i in indicators]
    })

@bp.route('/stocks/<symbol>/indicators', methods=['GET'])
def get_stock_indicators(symbol):
    """Get financial indicators for a stock"""
    stock = Stock.query.filter_by(symbol=symbol.upper()).first_or_404()
    
    indicators = Indicator.query.filter_by(asset_id=stock.id)\
        .order_by(Indicator.calculated_at.desc()).all()
    
    # Group by indicator type
    grouped = {}
    for ind in indicators:
        if ind.indicator_type not in grouped:
            grouped[ind.indicator_type] = []
        grouped[ind.indicator_type].append(ind.to_dict())
    
    return jsonify(grouped)
