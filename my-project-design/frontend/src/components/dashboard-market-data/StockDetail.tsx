import React, { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  DollarSign,
  Activity,
  Calendar,
  TrendingUp as ArrowUp,
  TrendingDown as ArrowDown,
  Star,
  StarOff,
  X
} from 'lucide-react'
import type {
  Stock,
  FinancialIndicators,
  MarketDataPoint,
  ChartTimeframe
} from '@/product/sections/dashboard-market-data/types'

interface StockDetailProps {
  stock: Stock
  indicators: FinancialIndicators
  historicalData: MarketDataPoint[]
  timeframes: ChartTimeframe[]
  selectedTimeframe: string
  onTimeframeChange: (timeframeId: string) => void
  onClose?: () => void
  onAddToWatchlist?: (symbol: string) => void
  onRemoveFromWatchlist?: (symbol: string) => void
  isInWatchlist?: boolean
}

export function StockDetail({
  stock,
  indicators,
  historicalData,
  timeframes,
  selectedTimeframe,
  onTimeframeChange,
  onClose,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  isInWatchlist = false,
}: StockDetailProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'indicators' | 'fundamentals'>('overview')

  const formatCurrency = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
    return `$${value.toFixed(2)}`
  }

  const formatNumber = (value: number) => {
    if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`
    if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`
    return value.toLocaleString()
  }

  const isPositive = stock.changePercent >= 0

  // Simple chart placeholder - in production, this would use a charting library
  const ChartPlaceholder = () => {
    const maxPrice = Math.max(...historicalData.map(d => d.high))
    const minPrice = Math.min(...historicalData.map(d => d.low))
    const range = maxPrice - minPrice

    return (
      <div className="h-64 bg-slate-50 dark:bg-slate-900/50 rounded-lg p-4 relative">
        <div className="absolute inset-4 flex items-end justify-between gap-1">
          {historicalData.slice(-20).map((point, idx) => {
            const height = ((point.close - minPrice) / range) * 100
            const isUp = point.close >= point.open
            return (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center justify-end group"
                style={{ height: '100%' }}
              >
                <div
                  className={`w-full rounded-t ${isUp
                      ? 'bg-emerald-500 dark:bg-emerald-400'
                      : 'bg-red-500 dark:bg-red-400'
                    } group-hover:opacity-80 transition-opacity`}
                  style={{ height: `${height}%` }}
                  title={`$${point.close.toFixed(2)}`}
                />
              </div>
            )
          })}
        </div>
        <div className="absolute bottom-2 left-4 right-4 flex justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{historicalData[0]?.date}</span>
          <span>{historicalData[historicalData.length - 1]?.date}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{stock.symbol}</h1>
            <button
              onClick={() => {
                if (isInWatchlist) {
                  onRemoveFromWatchlist?.(stock.symbol)
                } else {
                  onAddToWatchlist?.(stock.symbol)
                }
              }}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              {isInWatchlist ? (
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              ) : (
                <StarOff className="w-5 h-5 text-slate-400" />
              )}
            </button>
          </div>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">{stock.name}</p>

          <div className="flex items-baseline gap-4">
            <div className="text-4xl font-bold text-slate-900 dark:text-white">
              ${stock.currentPrice.toFixed(2)}
            </div>
            <div className={`flex items-center gap-2 text-xl font-semibold ${isPositive
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-red-600 dark:text-red-400'
              }`}>
              {isPositive ? <ArrowUp className="w-5 h-5" /> : <ArrowDown className="w-5 h-5" />}
              <span>{isPositive ? '+' : ''}{stock.change.toFixed(2)}</span>
              <span>({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)</span>
            </div>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Market Cap</div>
          <div className="text-lg font-semibold text-slate-900 dark:text-white">
            {formatCurrency(stock.marketCap)}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">52W High</div>
          <div className="text-lg font-semibold text-slate-900 dark:text-white">
            ${stock.high52Week.toFixed(2)}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">52W Low</div>
          <div className="text-lg font-semibold text-slate-900 dark:text-white">
            ${stock.low52Week.toFixed(2)}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Volume</div>
          <div className="text-lg font-semibold text-slate-900 dark:text-white">
            {formatNumber(stock.volume)}
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Price Chart
          </h2>
          <div className="flex gap-2">
            {timeframes.map((tf) => (
              <button
                key={tf.id}
                onClick={() => onTimeframeChange(tf.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${selectedTimeframe === tf.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>
        <ChartPlaceholder />
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'indicators', label: 'Indicators', icon: TrendingUp },
            { id: 'fundamentals', label: 'Fundamentals', icon: DollarSign },
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id
                    ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-300'
                  }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Returns</h3>
              <div className="space-y-3">
                {[
                  { label: 'Daily', value: indicators.dailyReturn },
                  { label: 'Weekly', value: indicators.weeklyReturn },
                  { label: 'Monthly', value: indicators.monthlyReturn },
                  { label: 'YTD', value: indicators.ytdReturn },
                  { label: 'Annualized', value: indicators.annualizedReturn },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">{item.label}</span>
                    <span className={`font-semibold ${item.value >= 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400'
                      }`}>
                      {item.value >= 0 ? '+' : ''}{item.value.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Volatility</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Volatility</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.volatility.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Beta</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.beta.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Sharpe Ratio</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.sharpeRatio.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'indicators' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Moving Averages</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">SMA 20</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ${indicators.sma20.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">SMA 50</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ${indicators.sma50.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">SMA 200</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ${indicators.sma200.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">EMA 12</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ${indicators.ema12.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">EMA 26</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ${indicators.ema26.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Momentum</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">RSI</span>
                  <span className={`font-semibold ${indicators.rsi > 70
                      ? 'text-red-600 dark:text-red-400'
                      : indicators.rsi < 30
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-white'
                    }`}>
                    {indicators.rsi.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">MACD</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.macd.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">MACD Signal</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.macdSignal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">MACD Histogram</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.macdHistogram.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Stochastic</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.stochastic.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Volume</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Volume MA</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formatNumber(indicators.volumeMA)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Volume Ratio</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {indicators.volumeRatio.toFixed(2)}x
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">OBV</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formatNumber(indicators.onBalanceVolume)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fundamentals' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Company Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Sector</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{stock.sector}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Industry</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{stock.industry}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Exchange</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{stock.exchange}</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Financial Ratios</h3>
              <div className="space-y-3">
                {indicators.peRatio !== null && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">P/E Ratio</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {indicators.peRatio.toFixed(2)}
                    </span>
                  </div>
                )}
                {indicators.pbRatio !== null && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">P/B Ratio</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {indicators.pbRatio.toFixed(2)}
                    </span>
                  </div>
                )}
                {indicators.psRatio !== null && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">P/S Ratio</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {indicators.psRatio.toFixed(2)}
                    </span>
                  </div>
                )}
                {indicators.dividendYield !== null && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Dividend Yield</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {indicators.dividendYield.toFixed(2)}%
                    </span>
                  </div>
                )}
                {indicators.debtToEquity !== null && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Debt/Equity</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {indicators.debtToEquity.toFixed(2)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {indicators.supportLevel !== null && indicators.resistanceLevel !== null && (
              <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Price Levels</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Support</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      ${indicators.supportLevel.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Resistance</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      ${indicators.resistanceLevel.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
