// Reports Center Section Types

export interface Report {
  id: string
  title: string
  type: 'portfolio_performance' | 'market_analysis' | 'stock_analysis' | 'sector_comparison' | 'custom'
  status: 'generating' | 'completed' | 'failed'
  portfolioId?: string
  dateRange: {
    start: string
    end: string
  }
  generatedAt: string
  fileUrl?: string
  fileSize?: number
  pageCount?: number
  sections: string[]
  aiInsights: boolean
  errorMessage?: string
}

export interface ReportTemplate {
  id: string
  name: string
  description: string
  type: Report['type']
  sections: string[]
  previewImage?: string
}

export interface ReportSchedule {
  id: string
  name: string
  reportType: Report['type']
  templateId: string
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'custom'
  cronExpression?: string
  portfolioIds?: string[]
  recipients: string[]
  isActive: boolean
  lastGenerated?: string
  nextGeneration?: string
  createdAt: string
}

export interface ReportGenerationOptions {
  templateId: string
  portfolioIds?: string[]
  stockSymbols?: string[]
  dateRange: {
    start: string
    end: string
  }
  sections: string[]
  includeAIInsights: boolean
  includeCharts: boolean
  includeTables: boolean
  format: 'pdf' | 'excel' | 'csv'
}

export interface ReportPreview {
  reportId: string
  pages: Array<{
    pageNumber: number
    thumbnailUrl: string
    content: string
  }>
}
