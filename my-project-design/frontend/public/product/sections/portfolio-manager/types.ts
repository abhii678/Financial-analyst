// Portfolio Manager Section Types

export interface Portfolio {
  id: string
  name: string
  description?: string
  createdAt: string
  updatedAt: string
  totalValue: number
  totalCost: number
  totalReturn: number
  totalReturnPercent: number
  dailyChange: number
  dailyChangePercent: number
  cashBalance: number
  holdingsCount: number
}

export interface Holding {
  id: string
  portfolioId: string
  symbol: string
  name: string
  quantity: number
  averageCost: number
  currentPrice: number
  costBasis: number
  currentValue: number
  unrealizedGain: number
  unrealizedGainPercent: number
  realizedGain: number
  sector: string
  allocation: number // Percentage of portfolio
  lastUpdated: string
}

export interface Transaction {
  id: string
  portfolioId: string
  symbol: string
  name: string
  type: 'buy' | 'sell' | 'dividend' | 'split' | 'fee'
  date: string
  quantity: number
  price: number
  fees: number
  totalAmount: number
  notes?: string
  createdAt: string
}

export interface PortfolioPerformance {
  portfolioId: string
  period: string // '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'YTD' | 'ALL'
  totalReturn: number
  totalReturnPercent: number
  annualizedReturn: number
  volatility: number
  sharpeRatio: number
  sortinoRatio: number
  beta: number
  alpha: number
  maxDrawdown: number
  winRate: number
  calculatedAt: string
}

export interface Allocation {
  category: string // 'sector' | 'asset_class' | 'holding'
  name: string
  value: number
  percentage: number
  targetPercentage?: number
}

export interface OptimizationConstraint {
  type: 'min_allocation' | 'max_allocation' | 'sector_limit' | 'holding_limit'
  symbol?: string
  sector?: string
  value: number
}

export interface OptimizationResult {
  portfolioId: string
  objective: 'max_sharpe' | 'min_variance' | 'max_return' | 'risk_parity' | 'equal_weight'
  expectedReturn: number
  expectedVolatility: number
  sharpeRatio: number
  recommendedAllocation: Array<{
    symbol: string
    currentAllocation: number
    recommendedAllocation: number
    change: number
    action: 'buy' | 'sell' | 'hold'
    quantity: number
  }>
  constraints: OptimizationConstraint[]
  calculatedAt: string
}

export interface Benchmark {
  id: string
  name: string
  symbol: string
  performance: PortfolioPerformance
}

export interface PerformanceDataPoint {
  date: string
  portfolioValue: number
  benchmarkValue?: number
  return: number
  cumulativeReturn: number
}
