from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.api import bp
from app.models import Portfolio, Holding, Transaction, Stock, MarketData
from app import db
from datetime import datetime

@bp.route('/portfolios', methods=['GET'])
@jwt_required()
def get_portfolios():
    """Get user's portfolios"""
    user_id = get_jwt_identity()
    portfolios = Portfolio.query.filter_by(user_id=user_id).all()
    
    result = []
    for portfolio in portfolios:
        portfolio_dict = portfolio.to_dict()
        # Calculate portfolio metrics
        holdings = Holding.query.filter_by(portfolio_id=portfolio.id).all()
        total_cost = sum(float(h.quantity) * float(h.average_cost) for h in holdings)
        total_value = 0
        
        for holding in holdings:
            # Get current price
            latest_data = MarketData.query.filter_by(asset_id=holding.asset_id)\
                .order_by(MarketData.date.desc()).first()
            if latest_data:
                current_price = float(latest_data.close)
                total_value += float(holding.quantity) * current_price
        
        portfolio_dict['total_value'] = total_value
        portfolio_dict['total_cost'] = total_cost
        portfolio_dict['total_return'] = total_value - total_cost
        portfolio_dict['total_return_percent'] = ((total_value - total_cost) / total_cost * 100) if total_cost > 0 else 0
        portfolio_dict['holdings_count'] = len(holdings)
        result.append(portfolio_dict)
    
    return jsonify({'portfolios': result})

@bp.route('/portfolios', methods=['POST'])
@jwt_required()
def create_portfolio():
    """Create a new portfolio"""
    user_id = get_jwt_identity()
    data = request.get_json()
    
    portfolio = Portfolio(
        id=f"portfolio-{datetime.now().timestamp()}",
        user_id=user_id,
        name=data.get('name'),
        description=data.get('description')
    )
    
    db.session.add(portfolio)
    db.session.commit()
    
    return jsonify(portfolio.to_dict()), 201

@bp.route('/portfolios/<portfolio_id>', methods=['GET'])
@jwt_required()
def get_portfolio(portfolio_id):
    """Get portfolio details with holdings"""
    user_id = get_jwt_identity()
    portfolio = Portfolio.query.filter_by(id=portfolio_id, user_id=user_id).first_or_404()
    
    holdings = Holding.query.filter_by(portfolio_id=portfolio_id).all()
    holdings_data = []
    
    for holding in holdings:
        # Get asset info
        stock = Stock.query.filter_by(id=holding.asset_id).first()
        if stock:
            # Get current price
            latest_data = MarketData.query.filter_by(asset_id=holding.asset_id)\
                .order_by(MarketData.date.desc()).first()
            current_price = float(latest_data.close) if latest_data else float(holding.average_cost)
            
            holding_dict = holding.to_dict(current_price=current_price)
            holding_dict['symbol'] = stock.symbol
            holding_dict['name'] = stock.name
            holding_dict['sector'] = stock.sector
            holdings_data.append(holding_dict)
    
    portfolio_dict = portfolio.to_dict()
    portfolio_dict['holdings'] = holdings_data
    
    return jsonify(portfolio_dict)

@bp.route('/portfolios/<portfolio_id>/transactions', methods=['POST'])
@jwt_required()
def add_transaction(portfolio_id):
    """Add a transaction to a portfolio"""
    user_id = get_jwt_identity()
    portfolio = Portfolio.query.filter_by(id=portfolio_id, user_id=user_id).first_or_404()
    
    data = request.get_json()
    transaction = Transaction(
        id=f"txn-{datetime.now().timestamp()}",
        portfolio_id=portfolio_id,
        asset_id=data.get('asset_id'),
        type=data.get('type'),
        date=datetime.fromisoformat(data.get('date')),
        quantity=data.get('quantity'),
        price=data.get('price'),
        fees=data.get('fees', 0),
        total_amount=data.get('total_amount'),
        notes=data.get('notes')
    )
    
    db.session.add(transaction)
    
    # Update or create holding
    holding = Holding.query.filter_by(
        portfolio_id=portfolio_id,
        asset_id=data.get('asset_id')
    ).first()
    
    if data.get('type') == 'buy':
        if holding:
            # Update average cost
            total_quantity = float(holding.quantity) + float(data.get('quantity'))
            total_cost = (float(holding.quantity) * float(holding.average_cost)) + float(data.get('total_amount'))
            holding.average_cost = total_cost / total_quantity
            holding.quantity = total_quantity
        else:
            holding = Holding(
                id=f"holding-{datetime.now().timestamp()}",
                portfolio_id=portfolio_id,
                asset_id=data.get('asset_id'),
                quantity=data.get('quantity'),
                average_cost=data.get('price')
            )
            db.session.add(holding)
    elif data.get('type') == 'sell' and holding:
        holding.quantity = float(holding.quantity) - float(data.get('quantity'))
        if holding.quantity <= 0:
            db.session.delete(holding)
    
    db.session.commit()
    
    return jsonify(transaction.to_dict()), 201
