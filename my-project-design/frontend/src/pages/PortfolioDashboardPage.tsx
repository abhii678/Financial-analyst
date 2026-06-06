import React, { useState } from 'react'
import { PortfolioDashboard } from '@/components/portfolio-manager/PortfolioDashboard'
import dataSource from '@/product/sections/portfolio-manager/data.json'

export default function PortfolioDashboardPage() {
    const [selectedPortfolioId, setSelectedPortfolioId] = useState(dataSource.portfolios[0].id)

    const selectedPortfolio = dataSource.portfolios.find(p => p.id === selectedPortfolioId) || dataSource.portfolios[0]
    const portfolioPerformance = selectedPortfolio ? dataSource.performance[selectedPortfolio.id as keyof typeof dataSource.performance] : null
    const portfolioAllocations = selectedPortfolio ? dataSource.allocations[selectedPortfolio.id as keyof typeof dataSource.allocations] || [] : []
    const portfolioOptimization = selectedPortfolio ? dataSource.optimizationResults[selectedPortfolio.id as keyof typeof dataSource.optimizationResults] : null

    return (
        <div className="h-full">
            <PortfolioDashboard
                portfolios={dataSource.portfolios as any}
                selectedPortfolioId={selectedPortfolioId}
                holdings={dataSource.holdings as any}
                performance={portfolioPerformance || null}
                allocations={portfolioAllocations as any}
                optimizationResult={(portfolioOptimization || null) as any}
                onPortfolioSelect={(portfolioId) => {
                    setSelectedPortfolioId(portfolioId)
                    console.log('Portfolio selected:', portfolioId)
                }}
                onCreatePortfolio={() => {
                    console.log('Create portfolio')
                }}
                onAddTransaction={() => {
                    console.log('Add transaction')
                }}
                onOptimize={() => {
                    console.log('Optimize portfolio')
                }}
                onExport={() => {
                    console.log('Export portfolio')
                }}
            />
        </div>
    )
}
