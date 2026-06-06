# Dashboard & Market Data Section Specification

## Overview
The Dashboard & Market Data section is the primary user-facing interface for Finassist. It provides real-time stock monitoring, historical price visualization, financial indicator analysis, and search functionality for 50+ equities. This section serves as the command center for financial analysis and decision-making.

## Key Features

### 1. Market Dashboard
- **Real-Time Stock Monitoring**: Live price updates for tracked equities with color-coded change indicators
- **Market Overview**: Aggregate market metrics (total portfolio value, daily change, top gainers/losers)
- **Watchlist Management**: Quick access to favorite stocks with customizable watchlists
- **Quick Search**: Fast stock symbol/company name search with autocomplete
- **Market Summary Cards**: Key market indices, sector performance, and market sentiment indicators

### 2. Stock Detail View
- **Historical Price Charts**: Interactive candlestick/line charts showing OHLCV data with multiple timeframes (1D, 1W, 1M, 3M, 1Y, 5Y)
- **Financial Indicators Panel**: Display 10+ computed indicators:
  - Returns (daily, weekly, monthly, YTD)
  - Volatility metrics (standard deviation, beta)
  - Trend indicators (SMA, EMA, MACD)
  - Financial ratios (P/E, P/B, dividend yield)
  - Volume analysis
- **Real-Time Price Updates**: Live ticker with bid/ask spread
- **Company Fundamentals**: Market cap, sector, industry, 52-week high/low
- **News & Insights**: AI-generated insights and recent news integration

### 3. Search & Discovery
- **Advanced Search**: Search by symbol, company name, sector, or industry
- **Filter & Sort**: Filter by market cap, sector, price range, volume
- **Stock Comparison**: Side-by-side comparison of multiple stocks
- **Sector Performance**: Visual breakdown of sector performance

### 4. Analytics Dashboard
- **Portfolio Snapshot**: Quick view of portfolio performance (if user has portfolios)
- **Market Trends**: Visual trend analysis across selected equities
- **Indicator Heatmap**: Color-coded matrix showing indicator values across stocks
- **Correlation Analysis**: Stock correlation matrix visualization

## User Flows

### Primary Flow: Monitor Market & Analyze Stock
1. User lands on dashboard, sees real-time market overview
2. User searches for a stock or clicks from watchlist
3. User views stock detail with historical chart and indicators
4. User analyzes financial indicators and AI insights
5. User adds stock to watchlist or portfolio

### Secondary Flow: Compare Stocks
1. User searches for multiple stocks
2. User selects comparison mode
3. User views side-by-side comparison with charts and indicators
4. User makes investment decision based on analysis

### Tertiary Flow: Market Discovery
1. User browses sector performance
2. User filters stocks by criteria (market cap, sector, etc.)
3. User discovers new investment opportunities
4. User adds to watchlist for further analysis

## Design Requirements
- **Data-Dense Layout**: Professional financial terminal aesthetic with maximum information density
- **Real-Time Updates**: Visual indicators for live data (pulsing indicators, color changes)
- **Chart-First Design**: Charts are prominent and interactive
- **Responsive Tables**: Efficient display of 50+ equities with sorting, filtering, pagination
- **Color Coding**: Green/red for gains/losses, consistent across all views
- **Keyboard Navigation**: Full keyboard support for power users
- **Dark Mode Optimized**: Financial charts work best in dark mode for extended viewing

## Technical Indicators to Display
1. **Returns**: Daily, Weekly, Monthly, YTD, Annualized
2. **Volatility**: Standard Deviation, Beta, Sharpe Ratio
3. **Moving Averages**: SMA (20, 50, 200), EMA (12, 26)
4. **Momentum**: RSI, MACD, Stochastic Oscillator
5. **Volume**: Volume MA, Volume Ratio, On-Balance Volume
6. **Ratios**: P/E, P/B, P/S, Dividend Yield, Debt-to-Equity
7. **Price Levels**: 52-week high/low, support/resistance levels

## Data Requirements
- Support for 50+ equities simultaneously
- Historical data for multiple timeframes
- Real-time price updates (simulated in design)
- Indicator calculations displayed but not computed (backend handles)
- Sample data should represent diverse sectors and market caps
