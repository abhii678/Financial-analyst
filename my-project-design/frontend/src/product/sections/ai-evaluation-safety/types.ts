// AI Evaluation & Safety Section Types

export interface SystemHealth {
  overallScore: number
  performanceScore: number
  consistencyScore: number
  confidenceScore: number
  safetyScore: number
  lastUpdated: string
}

export interface PerformanceMetrics {
  totalRequests: number
  successfulRequests: number
  failedRequests: number
  averageResponseTime: number
  p95ResponseTime: number
  accuracy: number
  period: {
    start: string
    end: string
  }
}

export interface PromptVersion {
  id: string
  name: string
  version: string
  prompt: string
  performance: {
    accuracy: number
    consistency: number
    averageResponseTime: number
    usageCount: number
  }
  isActive: boolean
  createdAt: string
  optimizedAt?: string
}

export interface ConsistencyCheck {
  id: string
  query: string
  responses: Array<{
    timestamp: string
    response: string
    confidence: number
  }>
  consistencyScore: number
  contradictions: number
  status: 'consistent' | 'inconsistent' | 'needs_review'
  checkedAt: string
}

export interface ConfidenceMetrics {
  averageConfidence: number
  confidenceDistribution: Array<{
    range: string
    count: number
    percentage: number
  }>
  lowConfidenceRate: number
  highConfidenceRate: number
  threshold: number
  period: {
    start: string
    end: string
  }
}

export interface SafetyCheck {
  id: string
  query: string
  response: string
  safetyScore: number
  flags: Array<{
    type: 'disclaimer_missing' | 'risk_warning_needed' | 'bias_detected' | 'compliance_issue'
    severity: 'low' | 'medium' | 'high'
    description: string
  }>
  status: 'safe' | 'flagged' | 'blocked'
  checkedAt: string
}

export interface EvaluationReport {
  id: string
  type: 'performance' | 'consistency' | 'confidence' | 'safety' | 'comprehensive'
  period: {
    start: string
    end: string
  }
  metrics: Record<string, number>
  findings: string[]
  recommendations: string[]
  generatedAt: string
}
