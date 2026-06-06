import React, { useState, useMemo } from 'react'
import {
  Search,
  TrendingUp,
  TrendingDown,
  Star,
  StarOff,
  ArrowUpDown,
  RefreshCw,
  Activity,
  Plus,
  Check,
  X,
  Bell,
  Zap,
} from 'lucide-react'
import type {
  Stock,
  MarketOverview,
  Watchlist
} from '@/product/sections/dashboard-market-data/types'

interface MarketDashboardProps {
  stocks: Stock[]
  marketOverview: MarketOverview
  watchlists: Watchlist[]
  onStockSelect?: (symbol: string) => void
  onAddToWatchlist?: (symbol: string, watchlistId: string) => void
  onRemoveFromWatchlist?: (symbol: string, watchlistId: string) => void
  onCreateWatchlist?: (name: string) => void
  onRefresh?: () => void
  onAddStock?: (symbol: string) => Promise<void>
}

type SortField = 'symbol' | 'name' | 'price' | 'change' | 'changePercent' | 'volume' | 'marketCap'
type SortDirection = 'asc' | 'desc'
type TimeFilter = '1D' | '1W' | '1M' | '1Y'

// Sparkline paths for each card (positive = green upward, negative = red downward)
const SPARKLINES = {
  positive1: 'M0 20 L10 15 L20 18 L30 10 L40 12 L50 5 L60 8 L70 3 L80 6 L90 2 L100 5',
  positive2: 'M0 15 L20 12 L40 14 L60 8 L80 5 L100 2',
  negative: 'M0 5 L20 8 L40 6 L60 12 L80 15 L100 18',
  flat: 'M0 15 L25 14 L50 16 L75 12 L100 10',
}

// Chart data per time period
const CHART_PATHS: Record<TimeFilter, string> = {
  '1D': 'M0 300 Q100 290 200 310 T350 280 T500 260 T700 200 T900 180 T1000 190',
  '1W': 'M0 300 Q100 280 200 320 T400 200 T600 250 T800 120 T1000 150',
  '1M': 'M0 280 Q150 260 250 300 T450 220 T650 170 T850 100 T1000 130',
  '1Y': 'M0 320 Q200 300 350 280 T550 180 T750 100 T900 80 T1000 60',
}

const CHART_GAINS: Record<TimeFilter, string> = {
  '1D': '+$2,430.50 (0.2%)',
  '1W': '+$12,430.50 (9.2%)',
  '1M': '+$38,210.30 (28.4%)',
  '1Y': '+$192,530.00 (143.8%)',
}

// Market open hours check (Mon-Fri 9:30-16:00 ET approx.)
function isMarketOpen(): boolean {
  const now = new Date()
  const day = now.getUTCDay()
  const hour = now.getUTCHours()
  return day >= 1 && day <= 5 && hour >= 14 && hour < 21
}

export function MarketDashboard({
  stocks,
  marketOverview,
  watchlists,
  onStockSelect,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  onCreateWatchlist,
  onRefresh,
  onAddStock,
}: MarketDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortField, setSortField] = useState<SortField>('changePercent')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [selectedSector, setSelectedSector] = useState<string>('all')
  const [showWatchlistOnly, setShowWatchlistOnly] = useState(false)
  const [watchlistSymbols, setWatchlistSymbols] = useState<Set<string>>(
    new Set(watchlists.flatMap(wl => wl.stocks))
  )
  const [isAddingStock, setIsAddingStock] = useState(false)
  const [newStockSymbol, setNewStockSymbol] = useState('')
  const [isAddingLoading, setIsAddingLoading] = useState(false)
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('1W')
  const marketOpen = isMarketOpen()

  const sectors = useMemo(() => {
    const sectorSet = new Set(stocks.map(s => s.sector))
    return Array.from(sectorSet).sort()
  }, [stocks])

  const filteredAndSortedStocks = useMemo(() => {
    let filtered = stocks.filter(stock => {
      const matchesSearch =
        stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesSector = selectedSector === 'all' || stock.sector === selectedSector
      const matchesWatchlist = !showWatchlistOnly || watchlistSymbols.has(stock.symbol)
      return matchesSearch && matchesSector && matchesWatchlist
    })

    filtered.sort((a, b) => {
      let aVal: number | string
      let bVal: number | string
      switch (sortField) {
        case 'symbol': aVal = a.symbol; bVal = b.symbol; break
        case 'name': aVal = a.name; bVal = b.name; break
        case 'price': aVal = a.currentPrice; bVal = b.currentPrice; break
        case 'change': aVal = a.change; bVal = b.change; break
        case 'changePercent': aVal = a.changePercent; bVal = b.changePercent; break
        case 'volume': aVal = a.volume; bVal = b.volume; break
        case 'marketCap': aVal = a.marketCap; bVal = b.marketCap; break
        default: return 0
      }
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      return sortDirection === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number)
    })

    return filtered
  }, [stocks, searchQuery, selectedSector, showWatchlistOnly, watchlistSymbols, sortField, sortDirection])

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDirection('desc') }
  }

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

  const isInWatchlist = (symbol: string) => watchlistSymbols.has(symbol)

  const toggleWatchlist = (symbol: string) => {
    if (isInWatchlist(symbol)) {
      setWatchlistSymbols(prev => { const next = new Set(prev); next.delete(symbol); return next })
      onRemoveFromWatchlist?.(symbol, watchlists[0]?.id || '')
    } else {
      setWatchlistSymbols(prev => new Set(prev).add(symbol))
      onAddToWatchlist?.(symbol, watchlists[0]?.id || '')
    }
  }

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <button onClick={() => handleSort(field)} className="flex items-center gap-1 hover:text-[#2877f6] transition-colors">
      {children}
      {sortField === field && <ArrowUpDown className={`w-3 h-3 ${sortDirection === 'desc' ? 'rotate-180' : ''}`} />}
    </button>
  )

  // Build index cards from marketOverview
  const indices = marketOverview?.marketIndices ?? []
  const statsCards = [
    {
      label: 'Total Portfolio Value',
      value: formatCurrency(marketOverview?.totalMarketValue ?? 0),
      change: (marketOverview?.dailyChangePercent ?? 0) >= 0,
      pct: `${(marketOverview?.dailyChangePercent ?? 0) >= 0 ? '+' : ''}${(marketOverview?.dailyChangePercent ?? 0).toFixed(2)}%`,
      spark: (marketOverview?.dailyChangePercent ?? 0) >= 0 ? SPARKLINES.positive1 : SPARKLINES.negative,
      color: (marketOverview?.dailyChangePercent ?? 0) >= 0 ? '#10b981' : '#f43f5e',
    },
    ...indices.slice(0, 3).map((idx, i) => ({
      label: idx.name,
      value: (idx.value ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      change: (idx.changePercent ?? 0) >= 0,
      pct: `${(idx.changePercent ?? 0) >= 0 ? '+' : ''}${(idx.changePercent ?? 0).toFixed(2)}%`,
      spark: i === 1 ? SPARKLINES.negative : i === 2 ? SPARKLINES.flat : SPARKLINES.positive2,
      color: (idx.changePercent ?? 0) >= 0 ? '#10b981' : '#f43f5e',
    })),
  ]

  const sectorData = (marketOverview?.sectorPerformance ?? []).slice(0, 8)
  const topGainers = (marketOverview?.topGainers ?? []).slice(0, 3)
  const topLosers = (marketOverview?.topLosers ?? []).slice(0, 3)
  const mostActive = (marketOverview?.mostActive ?? []).slice(0, 3)

  return (
    <div className="min-h-full bg-[#101722] text-slate-100 font-sans -m-4 md:-m-6 lg:-m-8">

      {/* ── Header ── */}
      <header className="h-20 border-b border-slate-800 flex items-center justify-between px-8 bg-[#101722]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center flex-1 max-w-xl">
          <div className="relative w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#2877f6] transition-colors" />
            <input
              type="text"
              placeholder="Search markets, stocks, or news (CMD+K)"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border-none rounded-xl py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#2877f6]/30 outline-none text-slate-200 placeholder-slate-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-6 ml-8">
          <button
            onClick={onRefresh}
            className="relative p-2 text-slate-500 hover:text-[#2877f6] transition-colors"
            title="Refresh"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#2877f6] rounded-full" />
          </button>
          <div className="h-6 w-px bg-slate-800" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider leading-none">Market Status</span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className={`w-2 h-2 rounded-full ${marketOpen ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <span className={`text-sm font-semibold ${marketOpen ? 'text-emerald-500' : 'text-rose-500'}`}>
                {marketOpen ? 'OPEN' : 'CLOSED'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="p-8">

        {/* ── Stat Cards Row ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {statsCards.slice(0, 4).map((card, i) => (
            <div
              key={i}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-sm hover:shadow-lg hover:border-slate-700 transition-all duration-300 cursor-default"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-sm font-medium text-slate-400">{card.label}</h3>
                  <div className="text-2xl font-bold mt-1 text-white tracking-tight">{card.value}</div>
                </div>
                <span
                  className={`px-2 py-1 text-xs font-bold rounded-lg ${card.change
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-rose-500/15 text-rose-400'
                    }`}
                >
                  {card.pct}
                </span>
              </div>
              <div className="h-12 w-full mt-2">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 20">
                  <path
                    d={card.spark}
                    fill="none"
                    stroke={card.color}
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    className="sparkline-path"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* ── Main Grid: Chart + Right Panel ── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">

          {/* Left: Chart + Sector Performance */}
          <div className="xl:col-span-2 space-y-8">

            {/* Market Performance Chart */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 relative overflow-hidden">
              {/* Header */}
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-lg font-bold text-white">Market Performance</h2>
                  <p className="text-sm text-slate-400 mt-0.5">Live performance of tracked assets</p>
                </div>
                <div className="flex gap-1 p-1 bg-slate-800 rounded-lg">
                  {(['1D', '1W', '1M', '1Y'] as TimeFilter[]).map(t => (
                    <button
                      key={t}
                      onClick={() => setTimeFilter(t)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${timeFilter === t
                          ? 'bg-[#2877f6] text-white shadow-lg shadow-[#2877f6]/25'
                          : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart area */}
              <div className="relative h-[300px] w-full">
                {/* Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between opacity-10 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="border-t border-slate-400 w-full" />
                  ))}
                </div>

                {/* SVG chart */}
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 300">
                  <defs>
                    <linearGradient id="blueGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: 'rgba(40,119,246,0.22)', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: 'rgba(40,119,246,0)', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  {/* Filled area */}
                  <path
                    d={`${CHART_PATHS[timeFilter]} V300 H0 Z`}
                    fill="url(#blueGrad)"
                  />
                  {/* Line */}
                  <path
                    d={CHART_PATHS[timeFilter]}
                    fill="none"
                    stroke="#2877f6"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Dot at peak */}
                  <circle cx="900" cy="80" r="5" fill="white" stroke="#2877f6" strokeWidth="3" />
                </svg>

                {/* Glassmorphism legend */}
                <div className="absolute top-4 left-4 glass px-4 py-3 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#2877f6]" />
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Selected Period</p>
                      <p className="text-sm font-bold text-white">{CHART_GAINS[timeFilter]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sector Performance */}
            {sectorData.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
                <h2 className="text-lg font-bold text-white mb-6">Sector Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
                  {sectorData.map(sector => {
                    const pct = sector.changePercent ?? 0
                    const positive = pct >= 0
                    const barWidth = Math.min(Math.abs(pct) * 15, 100)
                    return (
                      <div key={sector.sector} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">{sector.sector}</span>
                          <span className={`font-bold ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {positive ? '+' : ''}{pct.toFixed(1)}%
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${positive ? 'bg-emerald-500' : 'bg-rose-500'}`}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel */}
          <div className="space-y-6">

            {/* Top Gainers */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex justify-between items-center">
                <h2 className="font-bold text-white">Top Gainers</h2>
                <button className="text-[#2877f6] text-xs font-bold hover:underline">View All</button>
              </div>
              <div className="divide-y divide-slate-800">
                {topGainers.length > 0 ? topGainers.map(stock => (
                  <div
                    key={stock.symbol}
                    className="p-4 hover:bg-slate-800/50 transition-colors cursor-pointer"
                    onClick={() => onStockSelect?.(stock.symbol)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-xs text-slate-300">
                          {stock.symbol.slice(0, 4)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{stock.name}</p>
                          <p className="text-xs text-slate-500">{stock.sector}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">${(stock.currentPrice ?? 0).toFixed(2)}</p>
                        <p className="text-xs font-bold text-emerald-400">+{(stock.changePercent ?? 0).toFixed(2)}%</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <p className="p-4 text-sm text-slate-500 text-center">No data available</p>
                )}
              </div>
            </div>

            {/* Top Losers */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800">
                <h2 className="font-bold text-white">Top Losers</h2>
              </div>
              <div className="divide-y divide-slate-800">
                {topLosers.length > 0 ? topLosers.map(stock => (
                  <div
                    key={stock.symbol}
                    className="p-4 hover:bg-slate-800/50 transition-colors cursor-pointer"
                    onClick={() => onStockSelect?.(stock.symbol)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-xs text-slate-300">
                          {stock.symbol.slice(0, 4)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{stock.name}</p>
                          <p className="text-xs text-slate-500">{stock.sector}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">${(stock.currentPrice ?? 0).toFixed(2)}</p>
                        <p className="text-xs font-bold text-rose-400">{(stock.changePercent ?? 0).toFixed(2)}%</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <p className="p-4 text-sm text-slate-500 text-center">No data available</p>
                )}
              </div>
            </div>

            {/* Market Active */}
            <div className="bg-[#2877f6]/[0.06] border border-[#2877f6]/15 rounded-xl p-5 relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-4 h-4 text-[#2877f6]" />
                  <h2 className="font-bold text-white">Market Active</h2>
                </div>
                <div className="space-y-3">
                  {mostActive.length > 0 ? mostActive.map(stock => (
                    <div
                      key={stock.symbol}
                      className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors"
                      onClick={() => onStockSelect?.(stock.symbol)}
                    >
                      <span className="text-xs font-bold text-white">{stock.symbol}</span>
                      <span className="text-xs text-slate-400">{formatNumber(stock.volume ?? 0)} Vol</span>
                      <span className={`text-xs font-bold ${(stock.changePercent ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {(stock.changePercent ?? 0) >= 0 ? '+' : ''}{(stock.changePercent ?? 0).toFixed(1)}%
                      </span>
                    </div>
                  )) : (
                    <p className="text-sm text-slate-500 text-center py-2">No data available</p>
                  )}
                </div>
              </div>
              {/* Decorative icon */}
              <div className="absolute -bottom-6 -right-6 opacity-[0.07]">
                <TrendingUp className="w-28 h-28 text-[#2877f6] rotate-12" />
              </div>
            </div>
          </div>
        </div>

        {/* ── All Stocks Table (existing functionality) ── */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Sector filter */}
            <select
              value={selectedSector}
              onChange={e => setSelectedSector(e.target.value)}
              className="px-4 py-2.5 border border-slate-700 rounded-lg bg-slate-900 text-slate-200 text-sm focus:ring-2 focus:ring-[#2877f6]/30 outline-none cursor-pointer"
            >
              <option value="all">All Sectors</option>
              {sectors.map(sector => <option key={sector} value={sector}>{sector}</option>)}
            </select>

            {/* Watchlist filter */}
            <button
              onClick={() => setShowWatchlistOnly(!showWatchlistOnly)}
              className={`px-4 py-2.5 rounded-lg border transition-all flex items-center gap-2 text-sm font-medium ${showWatchlistOnly
                  ? 'bg-[#2877f6] text-white border-[#2877f6]'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                }`}
            >
              <Star className={`w-4 h-4 ${showWatchlistOnly ? 'fill-current' : ''}`} />
              Watchlist
            </button>

            {/* Add stock */}
            {onAddStock && (
              isAddingStock ? (
                <div className="flex items-center gap-1">
                  <input
                    autoFocus
                    type="text"
                    placeholder="Symbol..."
                    value={newStockSymbol}
                    onChange={e => setNewStockSymbol(e.target.value.toUpperCase())}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && newStockSymbol) {
                        setIsAddingLoading(true)
                        onAddStock(newStockSymbol).then(() => { setIsAddingStock(false); setNewStockSymbol('') }).finally(() => setIsAddingLoading(false))
                      } else if (e.key === 'Escape') setIsAddingStock(false)
                    }}
                    className="w-28 px-3 py-2.5 border border-[#2877f6] rounded-lg bg-slate-900 text-white text-sm outline-none ring-2 ring-[#2877f6]/20"
                  />
                  <button
                    disabled={!newStockSymbol || isAddingLoading}
                    onClick={() => { setIsAddingLoading(true); onAddStock(newStockSymbol).then(() => { setIsAddingStock(false); setNewStockSymbol('') }).finally(() => setIsAddingLoading(false)) }}
                    className="p-2.5 bg-[#2877f6] text-white rounded-lg hover:bg-[#2877f6]/90 disabled:opacity-50 transition-colors"
                  >
                    {isAddingLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setIsAddingStock(false)} className="p-2.5 bg-slate-800 text-slate-400 rounded-lg hover:bg-slate-700 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAddingStock(true)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#2877f6] text-white rounded-lg hover:bg-[#2877f6]/90 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span className="font-medium">Add Stock</span>
                </button>
              )
            )}
          </div>

          {/* Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800/50 border-b border-slate-800">
                  <tr>
                    {[
                      { field: 'symbol' as SortField, label: 'Symbol', align: 'left' },
                      { field: 'name' as SortField, label: 'Name', align: 'left' },
                      { field: 'price' as SortField, label: 'Price', align: 'right' },
                      { field: 'change' as SortField, label: 'Change', align: 'right' },
                      { field: 'changePercent' as SortField, label: '% Change', align: 'right' },
                      { field: 'volume' as SortField, label: 'Volume', align: 'right' },
                      { field: 'marketCap' as SortField, label: 'Market Cap', align: 'right' },
                    ].map(col => (
                      <th
                        key={col.field}
                        className={`px-5 py-4 text-${col.align} text-xs font-semibold text-slate-400 uppercase tracking-wider`}
                      >
                        <SortButton field={col.field}>{col.label}</SortButton>
                      </th>
                    ))}
                    <th className="px-5 py-4 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider">Watch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredAndSortedStocks.map(stock => {
                    const isPositive = stock.changePercent >= 0
                    return (
                      <tr
                        key={stock.symbol}
                        className="hover:bg-slate-800/40 cursor-pointer transition-colors group"
                        onClick={() => onStockSelect?.(stock.symbol)}
                      >
                        <td className="px-5 py-4">
                          <div className="font-semibold text-white group-hover:text-[#2877f6] transition-colors">{stock.symbol}</div>
                          <div className="text-xs text-slate-500">{stock.exchange}</div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="text-sm text-slate-300">{stock.name}</div>
                          <div className="text-xs text-slate-500">{stock.sector}</div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="font-mono font-medium text-white">${stock.currentPrice.toFixed(2)}</div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className={`font-mono font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {isPositive ? '+' : ''}{stock.change.toFixed(2)}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold leading-none ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                            }`}>
                            {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="text-sm font-mono text-slate-400">{formatNumber(stock.volume)}</div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="text-sm font-mono text-slate-400">{formatCurrency(stock.marketCap)}</div>
                        </td>
                        <td className="px-5 py-4 text-center">
                          <button
                            onClick={e => { e.stopPropagation(); toggleWatchlist(stock.symbol) }}
                            className="p-1.5 hover:bg-slate-700 rounded-md transition-colors text-slate-500 hover:text-white"
                          >
                            {isInWatchlist(stock.symbol)
                              ? <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                              : <StarOff className="w-4 h-4 opacity-50" />
                            }
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            {filteredAndSortedStocks.length === 0 && (
              <div className="py-20 text-center text-slate-400 flex flex-col items-center">
                <Search className="w-12 h-12 text-slate-600 mb-4" />
                <p className="text-lg font-medium">No stocks found</p>
                <p className="text-sm text-slate-500 mt-1">Try adjusting your filters or search query.</p>
              </div>
            )}
          </div>

          <div className="text-sm text-slate-500 flex justify-between items-center px-1">
            <span>Showing <span className="font-medium text-slate-300">{filteredAndSortedStocks.length}</span> of <span className="font-medium text-slate-300">{stocks.length}</span> stocks</span>
          </div>
        </div>

      </div>
    </div>
  )
}
