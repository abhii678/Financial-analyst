import React, { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  PieChart,
  Target,
  Activity,
  Plus,
  RefreshCw,
  Download,
  Settings
} from 'lucide-react'
import type {
  Portfolio,
  Holding,
  PortfolioPerformance,
  Allocation,
  OptimizationResult
} from '@/product/sections/portfolio-manager/types'

interface PortfolioDashboardProps {
  portfolios: Portfolio[]
  selectedPortfolioId: string
  holdings: Holding[]
  performance: PortfolioPerformance | null
  allocations: Allocation[]
  optimizationResult: OptimizationResult | null
  onPortfolioSelect: (portfolioId: string) => void
  onCreatePortfolio?: () => void
  onAddTransaction?: () => void
  onOptimize?: () => void
  onExport?: () => void
}

export function PortfolioDashboard({
  portfolios,
  selectedPortfolioId,
  holdings,
  performance,
  allocations,
  optimizationResult,
  onPortfolioSelect,
  onCreatePortfolio,
  onAddTransaction,
  onOptimize,
  onExport,
}: PortfolioDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'holdings' | 'performance' | 'optimization'>('overview')

  const selectedPortfolio = portfolios.find(p => p.id === selectedPortfolioId) || portfolios[0]
  const portfolioHoldings = holdings.filter(h => h.portfolioId === selectedPortfolioId)

  const formatCurrency = (value: number) => {
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
    if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`
    return `$${value.toFixed(2)}`
  }

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
  }

  const isPositive = selectedPortfolio.dailyChangePercent >= 0

  // Simple pie chart placeholder for allocation
  const AllocationChart = () => {
    const colors = [
      'bg-blue-500',
      'bg-emerald-500',
      'bg-amber-500',
      'bg-purple-500',
      'bg-red-500',
      'bg-cyan-500',
      'bg-pink-500',
      'bg-slate-500'
    ]

    return (
      <div className="relative w-64 h-64 mx-auto">
        <svg viewBox="0 0 100 100" className="transform -rotate-90">
          {allocations.map((allocation, idx) => {
            const percentage = allocation.percentage
            const offset = allocations.slice(0, idx).reduce((sum, a) => sum + a.percentage, 0)
            const circumference = 2 * Math.PI * 40
            const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`
            const strokeDashoffset = -(offset / 100) * circumference

            return (
              <circle
                key={allocation.name}
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="20"
                className={colors[idx % colors.length]}
                style={{
                  strokeDasharray,
                  strokeDashoffset,
                }}
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {formatCurrency(selectedPortfolio.totalValue)}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Total Value</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <select
            value={selectedPortfolioId}
            onChange={(e) => onPortfolioSelect(e.target.value)}
            className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {portfolios.map(portfolio => (
              <option key={portfolio.id} value={portfolio.id}>
                {portfolio.name}
              </option>
            ))}
          </select>
          {selectedPortfolio.description && (
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {selectedPortfolio.description}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {onCreatePortfolio && (
            <button
              onClick={onCreatePortfolio}
              className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Portfolio
            </button>
          )}
          {onAddTransaction && (
            <button
              onClick={onAddTransaction}
              className="px-4 py-2 bg-emerald-600 dark:bg-emerald-500 text-white rounded-lg hover:bg-emerald-700 dark:hover:bg-emerald-600 text-sm font-medium flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Transaction
            </button>
          )}
          {onExport && (
            <button
              onClick={onExport}
              className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          )}
        </div>
      </div>

      {/* Portfolio Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100 text-sm font-medium">Total Value</span>
            <DollarSign className="w-5 h-5 text-blue-200" />
          </div>
          <div className="text-3xl font-bold mb-1">{formatCurrency(selectedPortfolio.totalValue)}</div>
          <div className="flex items-center gap-1 text-sm">
            <span className="text-blue-100">Cash: {formatCurrency(selectedPortfolio.cashBalance)}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Return</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {formatCurrency(selectedPortfolio.totalReturn)}
          </div>
          <div className={`flex items-center gap-1 text-sm font-medium ${isPositive
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-red-600 dark:text-red-400'
            }`}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{formatPercent(selectedPortfolio.totalReturnPercent)}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Daily Change</div>
          <div className={`text-2xl font-bold mb-1 ${isPositive
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-red-600 dark:text-red-400'
            }`}>
            {formatCurrency(selectedPortfolio.dailyChange)}
          </div>
          <div className={`text-sm font-medium ${isPositive
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-red-600 dark:text-red-400'
            }`}>
            {formatPercent(selectedPortfolio.dailyChangePercent)}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <div className="text-sm text-slate-600 dark:text-slate-400 mb-1">Holdings</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {selectedPortfolio.holdingsCount}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {portfolioHoldings.length} positions
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      {performance && (
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Performance Metrics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Annualized Return</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">
                {formatPercent(performance.annualizedReturn)}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Volatility</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">
                {performance.volatility.toFixed(2)}%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Sharpe Ratio</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">
                {performance.sharpeRatio.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Beta</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">
                {performance.beta.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Alpha</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">
                {formatPercent(performance.alpha)}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Max Drawdown</div>
              <div className="text-lg font-semibold text-red-600 dark:text-red-400">
                {formatPercent(performance.maxDrawdown)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'holdings', label: 'Holdings', icon: PieChart },
            { id: 'performance', label: 'Performance', icon: TrendingUp },
            { id: 'optimization', label: 'Optimization', icon: Target },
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Allocation Chart */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Portfolio Allocation
              </h3>
              <AllocationChart />
              <div className="mt-6 space-y-2">
                {allocations.map((allocation, idx) => (
                  <div key={allocation.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-500'][idx % 4]
                        }`} />
                      <span className="text-sm text-slate-900 dark:text-white">{allocation.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {allocation.percentage.toFixed(1)}%
                      </span>
                      {allocation.targetPercentage && (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Target: {allocation.targetPercentage.toFixed(1)}%
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Holdings */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Top Holdings
              </h3>
              <div className="space-y-3">
                {portfolioHoldings
                  .sort((a, b) => b.allocation - a.allocation)
                  .slice(0, 5)
                  .map((holding) => (
                    <div key={holding.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                      <div className="flex-1">
                        <div className="font-semibold text-slate-900 dark:text-white">{holding.symbol}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">{holding.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {formatCurrency(holding.currentValue)}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">
                          {holding.allocation.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'holdings' && (
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">All Holdings</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      Symbol
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      Name
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      Quantity
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      Avg Cost
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      Current Price
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      Value
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      P/L
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">
                      Allocation
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {portfolioHoldings.map((holding) => {
                    const isGain = holding.unrealizedGain >= 0
                    return (
                      <tr key={holding.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-900 dark:text-white">{holding.symbol}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm text-slate-900 dark:text-white">{holding.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{holding.sector}</div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm text-slate-900 dark:text-white">{holding.quantity}</div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm text-slate-900 dark:text-white">
                            ${holding.averageCost.toFixed(2)}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm text-slate-900 dark:text-white">
                            ${holding.currentPrice.toFixed(2)}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">
                            {formatCurrency(holding.currentValue)}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className={`text-sm font-semibold ${isGain
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-red-600 dark:text-red-400'
                            }`}>
                            {formatCurrency(holding.unrealizedGain)}
                          </div>
                          <div className={`text-xs ${isGain
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-red-600 dark:text-red-400'
                            }`}>
                            {formatPercent(holding.unrealizedGainPercent)}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="text-sm text-slate-900 dark:text-white">
                            {holding.allocation.toFixed(2)}%
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'performance' && performance && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Performance Summary
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total Return</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {formatPercent(performance.totalReturnPercent)}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {formatCurrency(performance.totalReturn)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Win Rate</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {performance.winRate.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Sortino Ratio</div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {performance.sortinoRatio.toFixed(2)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Max Drawdown</div>
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {formatPercent(performance.maxDrawdown)}
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Chart Placeholder */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Performance Chart
              </h3>
              <div className="h-64 bg-slate-50 dark:bg-slate-900/50 rounded-lg flex items-center justify-center text-slate-400">
                Performance chart visualization (integrate charting library)
              </div>
            </div>
          </div>
        )}

        {activeTab === 'optimization' && optimizationResult && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Optimization Results
                </h3>
                {onOptimize && (
                  <button
                    onClick={onOptimize}
                    className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium"
                  >
                    Re-optimize
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Expected Return</div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">
                    {formatPercent(optimizationResult.expectedReturn)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Expected Volatility</div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">
                    {optimizationResult.expectedVolatility.toFixed(2)}%
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Sharpe Ratio</div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">
                    {optimizationResult.sharpeRatio.toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
                  Recommended Allocation Changes
                </h4>
                {optimizationResult.recommendedAllocation.map((rec, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="font-semibold text-slate-900 dark:text-white">{rec.symbol}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {rec.currentAllocation.toFixed(1)}% → {rec.recommendedAllocation.toFixed(1)}%
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className={`px-3 py-1 rounded text-sm font-medium ${rec.action === 'buy'
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : rec.action === 'sell'
                            ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}>
                        {rec.action.toUpperCase()}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {rec.quantity > 0 ? '+' : ''}{rec.quantity} shares
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
