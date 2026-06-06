from fastapi import APIRouter, Query
from typing import List, Optional
from app.services.stock_service import stock_service
from app.schemas.market import StockQuote, MarketOverview

router = APIRouter(prefix="/api/stocks", tags=["Stocks"])


@router.get("", response_model=List[StockQuote])
async def get_stocks(
    symbols: Optional[str] = Query(None, description="Comma-separated list of stock symbols")
):
    """Get stock quotes for specified symbols or default demo stocks"""
    if symbols:
        symbol_list = [s.strip().upper() for s in symbols.split(",")]
    else:
        symbol_list = stock_service.DEMO_SYMBOLS
    
    return stock_service.get_multiple_quotes(symbol_list)


@router.get("/quote/{symbol}", response_model=StockQuote)
async def get_stock_quote(symbol: str):
    """Get detailed quote for a specific stock"""
    quote = stock_service.get_stock_quote(symbol.upper())
    if not quote:
        return {"error": f"Stock {symbol} not found"}
    return quote


@router.get("/market/overview", response_model=MarketOverview)
async def get_market_overview():
    """Get market overview with indices, sectors, top movers"""
    return stock_service.get_market_overview()
