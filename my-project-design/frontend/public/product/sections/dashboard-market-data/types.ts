// Dashboard & Market Data Section Types

export interface Stock {
  symbol: string
  name: string
  exchange: string
  sector: string
  industry: string
  marketCap: number
  currentPrice: number
  previousClose: number
  change: number
  changePercent: number
  volume: number
  averageVolume: number
  high52Week: number
  low52Week: number
  peRatio: number | null
  dividendYield: number | null
  beta: number | null
  lastUpdated: string
}

export interface MarketDataPoint {
  date: string
  open: number
  high: number
  low: number
  close: number
  volume: number
  adjustedClose?: number
}

export interface FinancialIndicators {
  // Returns
  dailyReturn: number
  weeklyReturn: number
  monthlyReturn: number
  ytdReturn: number
  annualizedReturn: number
  
  // Volatility
  volatility: number // Standard deviation
  beta: number
  sharpeRatio: number
  
  // Moving Averages
  sma20: number
  sma50: number
  sma200: number
  ema12: number
  ema26: number
  
  // Momentum
  rsi: number // Relative Strength Index (0-100)
  macd: number
  macdSignal: number
  macdHistogram: number
  stochastic: number
  
  // Volume
  volumeMA: number
  volumeRatio: number // Current volume / Average volume
  onBalanceVolume: number
  
  // Ratios
  peRatio: number | null
  pbRatio: number | null
  psRatio: number | null
  dividendYield: number | null
  debtToEquity: number | null
  
  // Price Levels
  supportLevel: number | null
  resistanceLevel: number | null
  
  calculatedAt: string
}

export interface MarketOverview {
  totalMarketValue: number
  dailyChange: number
  dailyChangePercent: number
  topGainers: Stock[]
  topLosers: Stock[]
  mostActive: Stock[]
  marketIndices: Array<{
    name: string
    value: number
    change: number
    changePercent: number
  }>
  sectorPerformance: Array<{
    sector: string
    change: number
    changePercent: number
    stockCount: number
  }>
}

export interface Watchlist {
  id: string
  name: string
  stocks: string[] // Stock symbols
  createdAt: string
  updatedAt: string
}

export interface ChartTimeframe {
  id: string
  label: string
  days: number
}

export interface StockComparison {
  stocks: Stock[]
  indicators: Record<string, FinancialIndicators> // Keyed by symbol
  comparisonMetrics: Array<{
    metric: string
    values: Record<string, number> // Keyed by symbol
  }>
}
