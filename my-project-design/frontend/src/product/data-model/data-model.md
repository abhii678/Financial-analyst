# Data Model

## Entities

### User
The analyst or investor using the application who owns portfolios, interacts with the AI analyst, and generates reports.

### Asset
A generic financial instrument abstraction (e.g., stock, ETF) identified by symbol and exchange, enabling future extensibility.

### Stock
A specific type of asset (e.g., AAPL, GOOGL) with fundamental details such as company name, sector, industry, and market capitalization.

### MarketData
Raw time-series price data (OHLCV) for an asset, sourced from external market data providers.

### Indicator
Computed technical indicators (e.g., RSI, MACD, SMA) derived from market data and parameterized for analysis and AI reasoning.

### DataSource
An external market data provider used for fetching real-time and historical price data, tracking sync status and API usage.

### Portfolio
A collection of assets managed by a user to track performance, allocation, and risk.

### Transaction
A buy or sell event representing how assets enter or exit a portfolio, serving as the source of truth for portfolio state.

### Holding
The current position (quantity, average cost, unrealized PnL) of an asset within a portfolio, derived from transactions.

### AnalysisConversation
A chat session with the AI Analyst that maintains context across multiple financial queries.

### AIInteraction
A single AI query-response cycle containing the user question, retrieved context, reasoning chain, and final AI-generated answer.

### Report
A generated financial document (PDF) containing aggregated market data, portfolio analysis, indicators, and AI-driven insights.

## Relationships

- User has many Portfolios
- User has many AnalysisConversations
- User has many Reports
- Portfolio has many Transactions
- Portfolio has many Holdings
- Transaction belongs to Portfolio and Asset
- Holding belongs to Portfolio and Asset
- Asset has many MarketData entries
- Asset has many Indicators
- MarketData belongs to Asset and DataSource
- AnalysisConversation has many AIInteractions
- Stock inherits from Asset
