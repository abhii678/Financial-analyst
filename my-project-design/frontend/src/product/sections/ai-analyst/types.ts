// AI Analyst Section Types

export interface AnalysisConversation {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  messageCount: number
  lastMessage?: string
}

export interface AIInteraction {
  id: string
  conversationId: string
  userQuestion: string
  aiResponse: string
  reasoningChain: ReasoningStep[]
  dataCitations: DataCitation[]
  confidenceScore: number
  responseTime: number
  createdAt: string
}

export interface ReasoningStep {
  step: number
  description: string
  dataUsed?: string[]
  conclusion?: string
}

export interface DataCitation {
  type: 'market_data' | 'indicator' | 'portfolio' | 'historical' | 'external'
  source: string
  data: string
  timestamp?: string
}

export interface ChatMessage {
  id: string
  type: 'user' | 'assistant' | 'system'
  content: string
  reasoningChain?: ReasoningStep[]
  dataCitations?: DataCitation[]
  confidenceScore?: number
  timestamp: string
  isLoading?: boolean
}

export interface ConversationContext {
  portfolioIds?: string[]
  stockSymbols?: string[]
  timeRange?: {
    start: string
    end: string
  }
  topics?: string[]
}
