from app.routes.auth import router as auth_router
from app.routes.stocks import router as stocks_router
from app.routes.portfolio import router as portfolio_router, watchlist_router
from app.routes.ai import router as ai_router


__all__ = ["auth_router", "stocks_router", "portfolio_router", "watchlist_router", "ai_router"]
