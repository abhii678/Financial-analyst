import yfinance as yf
from typing import List, Optional
from datetime import datetime
from app.schemas.market import StockQuote, MarketOverview, MarketIndex, SectorPerformance


class StockService:
    # Popular stock symbols for demo
    DEMO_SYMBOLS = [
        "AAPL", "MSFT", "GOOGL", "AMZN", "NVDA", "META", "TSLA", "BRK-B",
        "V", "JNJ", "WMT", "MA", "PG", "UNH", "HD", "DIS", "BAC", "ADBE",
        "CRM", "NFLX", "PYPL", "INTC", "AMD", "COST", "PEP"
    ]
    
    MARKET_INDICES = [
        ("^GSPC", "S&P 500"),
        ("^IXIC", "NASDAQ"),
        ("^DJI", "DOW")
    ]
    
    @staticmethod
    def get_stock_quote(symbol: str) -> Optional[StockQuote]:
        try:
            ticker = yf.Ticker(symbol)
            info = ticker.info
            
            current_price = info.get("currentPrice") or info.get("regularMarketPrice", 0)
            previous_close = info.get("previousClose", 0)
            change = current_price - previous_close if current_price and previous_close else 0
            change_percent = (change / previous_close * 100) if previous_close else 0
            
            return StockQuote(
                symbol=symbol,
                name=info.get("shortName", symbol),
                exchange=info.get("exchange"),
                sector=info.get("sector"),
                industry=info.get("industry"),
                market_cap=info.get("marketCap"),
                current_price=current_price,
                previous_close=previous_close,
                change=round(change, 2),
                change_percent=round(change_percent, 2),
                volume=info.get("volume"),
                average_volume=info.get("averageVolume"),
                high_52_week=info.get("fiftyTwoWeekHigh"),
                low_52_week=info.get("fiftyTwoWeekLow"),
                pe_ratio=info.get("trailingPE"),
                dividend_yield=info.get("dividendYield"),
                beta=info.get("beta"),
                last_updated=datetime.utcnow()
            )
        except Exception as e:
            print(f"Error fetching {symbol}: {e}")
            return None
    
    @staticmethod
    def get_multiple_quotes(symbols: List[str]) -> List[StockQuote]:
        quotes = []
        for symbol in symbols:
            quote = StockService.get_stock_quote(symbol)
            if quote:
                quotes.append(quote)
        return quotes
    
    @staticmethod
    def get_market_indices() -> List[MarketIndex]:
        indices = []
        for symbol, name in StockService.MARKET_INDICES:
            try:
                ticker = yf.Ticker(symbol)
                info = ticker.info
                current = info.get("regularMarketPrice", 0)
                previous = info.get("previousClose", 0)
                change = current - previous if current and previous else 0
                change_percent = (change / previous * 100) if previous else 0
                
                indices.append(MarketIndex(
                    name=name,
                    value=round(current, 2),
                    change=round(change, 2),
                    change_percent=round(change_percent, 2)
                ))
            except Exception as e:
                print(f"Error fetching index {symbol}: {e}")
        return indices
    
    @staticmethod
    def get_market_overview() -> MarketOverview:
        # Get all demo stocks
        stocks = StockService.get_multiple_quotes(StockService.DEMO_SYMBOLS)
        
        # Calculate totals
        total_market_value = sum(s.market_cap or 0 for s in stocks)
        
        # Sort for top gainers/losers
        sorted_by_change = sorted(stocks, key=lambda x: x.change_percent, reverse=True)
        top_gainers = [s for s in sorted_by_change if s.change_percent > 0][:5]
        top_losers = [s for s in reversed(sorted_by_change) if s.change_percent < 0][:5]
        
        # Most active by volume
        most_active = sorted(stocks, key=lambda x: x.volume or 0, reverse=True)[:5]
        
        # Sector performance
        sectors = {}
        for stock in stocks:
            if stock.sector:
                if stock.sector not in sectors:
                    sectors[stock.sector] = {"changes": [], "count": 0}
                sectors[stock.sector]["changes"].append(stock.change_percent)
                sectors[stock.sector]["count"] += 1
        
        sector_performance = [
            SectorPerformance(
                sector=sector,
                change=sum(data["changes"]) / len(data["changes"]) if data["changes"] else 0,
                change_percent=sum(data["changes"]) / len(data["changes"]) if data["changes"] else 0,
                stock_count=data["count"]
            )
            for sector, data in sectors.items()
        ]
        
        # Daily change (sum of individual changes)
        daily_change = sum(s.change for s in stocks)
        daily_change_percent = sum(s.change_percent for s in stocks) / len(stocks) if stocks else 0
        
        return MarketOverview(
            total_market_value=total_market_value,
            daily_change=daily_change,
            daily_change_percent=round(daily_change_percent, 2),
            market_indices=StockService.get_market_indices(),
            sector_performance=sector_performance,
            top_gainers=top_gainers,
            top_losers=top_losers,
            most_active=most_active
        )


stock_service = StockService()
