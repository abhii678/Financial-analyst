from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class StockQuote(BaseModel):
    symbol: str
    name: str
    exchange: Optional[str] = None
    sector: Optional[str] = None
    industry: Optional[str] = None
    market_cap: Optional[float] = None
    current_price: float
    previous_close: Optional[float] = None
    change: float
    change_percent: float
    volume: Optional[int] = None
    average_volume: Optional[int] = None
    high_52_week: Optional[float] = None
    low_52_week: Optional[float] = None
    pe_ratio: Optional[float] = None
    dividend_yield: Optional[float] = None
    beta: Optional[float] = None
    last_updated: Optional[datetime] = None


class MarketIndex(BaseModel):
    name: str
    value: float
    change: float
    change_percent: float


class SectorPerformance(BaseModel):
    sector: str
    change: float
    change_percent: float
    stock_count: int


class MarketOverview(BaseModel):
    total_market_value: float
    daily_change: float
    daily_change_percent: float
    market_indices: List[MarketIndex]
    sector_performance: List[SectorPerformance]
    top_gainers: List[StockQuote]
    top_losers: List[StockQuote]
    most_active: List[StockQuote]
