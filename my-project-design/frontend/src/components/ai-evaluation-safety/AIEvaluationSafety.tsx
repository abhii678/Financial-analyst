import React, { useState } from 'react'
import {
  Shield,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  BarChart3,
  Settings,
  RefreshCw,
  FileText
} from 'lucide-react'
import type {
  SystemHealth,
  PerformanceMetrics,
  PromptVersion,
  ConsistencyCheck,
  ConfidenceMetrics,
  SafetyCheck
} from '@/product/sections/ai-evaluation-safety/types'

interface AIEvaluationSafetyProps {
  systemHealth: SystemHealth
  performanceMetrics: PerformanceMetrics
  promptVersions: PromptVersion[]
  consistencyChecks: ConsistencyCheck[]
  confidenceMetrics: ConfidenceMetrics
  safetyChecks: SafetyCheck[]
  onOptimizePrompt?: (promptId: string) => void
  onViewDetails?: (type: string, id: string) => void
}

export function AIEvaluationSafety({
  systemHealth,
  performanceMetrics,
  promptVersions,
  consistencyChecks,
  confidenceMetrics,
  safetyChecks,
  onOptimizePrompt,
  onViewDetails,
}: AIEvaluationSafetyProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'prompts' | 'consistency' | 'confidence' | 'safety'>('overview')

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 dark:text-emerald-400'
    if (score >= 75) return 'text-blue-600 dark:text-blue-400'
    if (score >= 60) return 'text-amber-600 dark:text-amber-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-emerald-100 dark:bg-emerald-900/30'
    if (score >= 75) return 'bg-blue-100 dark:bg-blue-900/30'
    if (score >= 60) return 'bg-amber-100 dark:bg-amber-900/30'
    return 'bg-red-100 dark:bg-red-900/30'
  }

  const formatPercent = (value: number) => {
    return `${(value * 100).toFixed(1)}%`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            AI Evaluation & Safety
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Monitor and optimize AI system reliability and safety
          </p>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100 text-sm font-medium">Overall Score</span>
            <Shield className="w-5 h-5 text-blue-200" />
          </div>
          <div className="text-3xl font-bold">{systemHealth.overallScore.toFixed(1)}</div>
          <div className="text-sm text-blue-100 mt-1">System Health</div>
        </div>

        {[
          { label: 'Performance', score: systemHealth.performanceScore, icon: Activity },
          { label: 'Consistency', score: systemHealth.consistencyScore, icon: BarChart3 },
          { label: 'Confidence', score: systemHealth.confidenceScore, icon: TrendingUp },
          { label: 'Safety', score: systemHealth.safetyScore, icon: Shield },
        ].map((metric, idx) => {
          const Icon = metric.icon
          return (
            <div
              key={idx}
              className={`${getScoreBgColor(metric.score)} rounded-lg p-6`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {metric.label}
                </span>
                <Icon className={`w-4 h-4 ${getScoreColor(metric.score)}`} />
              </div>
              <div className={`text-2xl font-bold ${getScoreColor(metric.score)}`}>
                {metric.score.toFixed(1)}
              </div>
            </div>
          )
        })}
      </div>

      {/* Performance Metrics */}
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Performance Metrics
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total Requests</div>
            <div className="text-xl font-bold text-slate-900 dark:text-white">
              {performanceMetrics.totalRequests.toLocaleString()}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Success: {formatPercent(performanceMetrics.successfulRequests / performanceMetrics.totalRequests)}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Accuracy</div>
            <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatPercent(performanceMetrics.accuracy)}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Avg Response Time</div>
            <div className="text-xl font-bold text-slate-900 dark:text-white">
              {performanceMetrics.averageResponseTime.toFixed(1)}s
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              P95: {performanceMetrics.p95ResponseTime.toFixed(1)}s
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Failed Requests</div>
            <div className="text-xl font-bold text-red-600 dark:text-red-400">
              {performanceMetrics.failedRequests}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {formatPercent(performanceMetrics.failedRequests / performanceMetrics.totalRequests)}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'prompts', label: 'Prompts', icon: Settings },
            { id: 'consistency', label: 'Consistency', icon: BarChart3 },
            { id: 'confidence', label: 'Confidence', icon: TrendingUp },
            { id: 'safety', label: 'Safety', icon: Shield },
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
            {/* Confidence Distribution */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Confidence Distribution
              </h3>
              <div className="space-y-3">
                {confidenceMetrics.confidenceDistribution.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600 dark:text-slate-400">{item.range}</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {item.count.toLocaleString()} ({item.percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Average Confidence</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formatPercent(confidenceMetrics.averageConfidence)}
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Checks */}
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Recent Safety Checks
              </h3>
              <div className="space-y-3">
                {safetyChecks.slice(0, 5).map((check) => (
                  <div
                    key={check.id}
                    className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {check.status === 'safe' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        )}
                        <span className="text-sm font-medium text-slate-900 dark:text-white">
                          Safety: {(check.safetyScore * 100).toFixed(0)}%
                        </span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded ${check.status === 'safe'
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                        }`}>
                        {check.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      {check.query}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'prompts' && (
          <div className="space-y-4">
            {promptVersions.map((prompt) => (
              <div
                key={prompt.id}
                className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {prompt.name}
                      </h3>
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                        {prompt.version}
                      </span>
                      {prompt.isActive && (
                        <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-xs font-medium">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                      {prompt.prompt}
                    </p>
                  </div>
                  {onOptimizePrompt && (
                    <button
                      onClick={() => onOptimizePrompt(prompt.id)}
                      className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Optimize
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Accuracy</div>
                    <div className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatPercent(prompt.performance.accuracy)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Consistency</div>
                    <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {formatPercent(prompt.performance.consistency)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Response Time</div>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">
                      {prompt.performance.averageResponseTime.toFixed(1)}s
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Usage</div>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">
                      {prompt.performance.usageCount.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'consistency' && (
          <div className="space-y-4">
            {consistencyChecks.map((check) => (
              <div
                key={check.id}
                className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                      {check.query}
                    </h3>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-slate-600 dark:text-slate-400">
                        Consistency: {(check.consistencyScore * 100).toFixed(0)}%
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">
                        {check.responses.length} responses
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm font-medium ${check.status === 'consistent'
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                      : check.status === 'inconsistent'
                        ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}>
                    {check.status}
                  </span>
                </div>
                {check.contradictions > 0 && (
                  <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded mb-4">
                    <div className="flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
                      <AlertTriangle className="w-4 h-4" />
                      <span>{check.contradictions} contradiction(s) detected</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'confidence' && (
          <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
              Confidence Metrics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Average Confidence</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatPercent(confidenceMetrics.averageConfidence)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Low Confidence Rate</div>
                <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {formatPercent(confidenceMetrics.lowConfidenceRate)}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Below {formatPercent(confidenceMetrics.threshold)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">High Confidence Rate</div>
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatPercent(confidenceMetrics.highConfidenceRate)}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Above {formatPercent(confidenceMetrics.threshold)}
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 dark:text-white">Distribution</h4>
              {confidenceMetrics.confidenceDistribution.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-400">{item.range}</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {item.count.toLocaleString()} ({item.percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                    <div
                      className="bg-blue-600 dark:bg-blue-400 h-3 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'safety' && (
          <div className="space-y-4">
            {safetyChecks.map((check) => (
              <div
                key={check.id}
                className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {check.status === 'safe' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                      )}
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        Safety Score: {(check.safetyScore * 100).toFixed(0)}%
                      </h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${check.status === 'safe'
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : check.status === 'flagged'
                            ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                        }`}>
                        {check.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                      <span className="font-medium">Query:</span> {check.query}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-2">
                      {check.response}
                    </p>
                  </div>
                </div>
                {check.flags.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                      Safety Flags:
                    </div>
                    {check.flags.map((flag, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded text-sm ${flag.severity === 'high'
                            ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                            : flag.severity === 'medium'
                              ? 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800'
                              : 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                          }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`font-medium ${flag.severity === 'high'
                              ? 'text-red-700 dark:text-red-400'
                              : flag.severity === 'medium'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-blue-700 dark:text-blue-400'
                            }`}>
                            {flag.type.replace(/_/g, ' ')}
                          </span>
                          <span className={`text-xs px-1.5 py-0.5 rounded ${flag.severity === 'high'
                              ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                              : flag.severity === 'medium'
                                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                            }`}>
                            {flag.severity}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {flag.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
