import { useMemo, useState, useEffect } from 'react'
import { MarketDashboard } from '@/components/dashboard-market-data/MarketDashboard'
import dataSource from '@/product/sections/dashboard-market-data/data.json'
import { stocksApi } from '@/services/api'

export default function MarketDashboardPage() {
    const [customStocks, setCustomStocks] = useState<any[]>([])

    // Load custom stocks from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('design_os_custom_stocks')
        if (saved) {
            try {
                setCustomStocks(JSON.parse(saved))
            } catch (e) {
                console.error('Failed to parse custom stocks', e)
            }
        }
    }, [])

    const handleAddStock = async (symbol: string) => {
        try {
            // Check if already exists
            if (dataSource.stocks.some(s => s.symbol === symbol) || customStocks.some(s => s.symbol === symbol)) {
                alert(`Stock ${symbol} is already in the list.`)
                return
            }

            const response = await stocksApi.getQuote(symbol)
            const quote = response.data

            // Map backend response (snake_case) to frontend type (camelCase)
            // Note: The backend returns snake_case, but our frontend uses camelCase.
            // We need to map it manually or align types.
            // Based on data.json, we need fields like: currentPrice, changePercent, etc.

            const newStock = {
                symbol: quote.symbol,
                name: quote.name,
                exchange: quote.exchange || 'N/A',
                sector: quote.sector || 'Unknown',
                industry: quote.industry || 'Unknown',
                marketCap: quote.market_cap || 0,
                currentPrice: quote.current_price,
                previousClose: quote.previous_close || 0,
                change: quote.change,
                changePercent: quote.change_percent,
                volume: quote.volume || 0,
                averageVolume: quote.average_volume || 0,
                high52Week: quote.high_52_week || 0,
                low52Week: quote.low_52_week || 0,
                peRatio: quote.pe_ratio,
                dividendYield: quote.dividend_yield,
                beta: quote.beta,
                lastUpdated: quote.last_updated || new Date().toISOString()
            }

            const updatedCustomStocks = [...customStocks, newStock]
            setCustomStocks(updatedCustomStocks)
            localStorage.setItem('design_os_custom_stocks', JSON.stringify(updatedCustomStocks))

        } catch (error) {
            console.error('Failed to add stock:', error)
            alert(`Failed to add stock ${symbol}. It might not be a valid symbol.`)
        }
    }

    // Enhance marketOverview with missing required properties (full stock objects)
    const marketOverview = useMemo(() => {
        const allStocks = [...dataSource.stocks, ...customStocks]

        return {
            ...dataSource.marketOverview,
            topGainers: allStocks
                .filter(s => s.changePercent > 0)
                .sort((a, b) => b.changePercent - a.changePercent)
                .slice(0, 5),
            topLosers: allStocks
                .filter(s => s.changePercent < 0)
                .sort((a, b) => a.changePercent - b.changePercent)
                .slice(0, 5),
            mostActive: allStocks
                .sort((a, b) => b.volume - a.volume)
                .slice(0, 5)
        }
    }, [customStocks]);

    return (
        <MarketDashboard
            stocks={[...dataSource.stocks, ...customStocks] as any}
            marketOverview={marketOverview as any}
            watchlists={dataSource.watchlists as any}
            onStockSelect={(symbol) => {
                console.log('Stock selected:', symbol)
            }}
            onAddToWatchlist={(symbol, watchlistId) => {
                console.log('Add to watchlist:', symbol, watchlistId)
            }}
            onRemoveFromWatchlist={(symbol, watchlistId) => {
                console.log('Remove from watchlist:', symbol, watchlistId)
            }}
            onCreateWatchlist={(name) => {
                console.log('Create watchlist:', name)
            }}
            onRefresh={() => {
                console.log('Refresh data')
            }}
            onAddStock={handleAddStock}
        />
    )
}
