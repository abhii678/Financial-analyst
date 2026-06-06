from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class PortfolioCreate(BaseModel):
    name: str
    description: Optional[str] = None
    currency: str = "USD"


class PortfolioResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    currency: str
    created_at: datetime
    
    class Config:
        from_attributes = True


class HoldingCreate(BaseModel):
    symbol: str
    quantity: float
    average_cost: float


class HoldingResponse(BaseModel):
    id: int
    portfolio_id: int
    symbol: str
    quantity: float
    average_cost: float
    
    class Config:
        from_attributes = True


class WatchlistCreate(BaseModel):
    name: str
    symbols: List[str] = []


class WatchlistResponse(BaseModel):
    id: int
    name: str
    symbols: List[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


class WatchlistUpdate(BaseModel):
    name: Optional[str] = None
    symbols: Optional[List[str]] = None
