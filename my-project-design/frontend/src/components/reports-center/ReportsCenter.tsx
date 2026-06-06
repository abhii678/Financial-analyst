import React, { useState } from 'react'
import {
  FileText,
  Download,
  Eye,
  Calendar,
  Plus,
  MoreVertical,
  CheckCircle2,
  Loader2,
  XCircle,
  Clock,
  Mail,
  Settings,
  Trash2
} from 'lucide-react'
import type {
  Report,
  ReportTemplate,
  ReportSchedule
} from '@/product/sections/reports-center/types'

interface ReportsCenterProps {
  reports: Report[]
  templates: ReportTemplate[]
  schedules: ReportSchedule[]
  onGenerateReport?: (templateId: string, options: any) => void
  onViewReport?: (reportId: string) => void
  onDownloadReport?: (reportId: string) => void
  onDeleteReport?: (reportId: string) => void
  onCreateSchedule?: () => void
  onEditSchedule?: (scheduleId: string) => void
  onDeleteSchedule?: (scheduleId: string) => void
}

export function ReportsCenter({
  reports,
  templates,
  schedules,
  onGenerateReport,
  onViewReport,
  onDownloadReport,
  onDeleteReport,
  onCreateSchedule,
  onEditSchedule,
  onDeleteSchedule,
}: ReportsCenterProps) {
  const [activeTab, setActiveTab] = useState<'reports' | 'templates' | 'schedules'>('reports')
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(2)} MB`
    if (bytes >= 1e3) return `${(bytes / 1e3).toFixed(2)} KB`
    return `${bytes} B`
  }

  const getStatusIcon = (status: Report['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
      case 'generating':
        return <Loader2 className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-spin" />
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
    }
  }

  const getTypeLabel = (type: Report['type']) => {
    const labels = {
      portfolio_performance: 'Portfolio Performance',
      market_analysis: 'Market Analysis',
      stock_analysis: 'Stock Analysis',
      sector_comparison: 'Sector Comparison',
      custom: 'Custom',
    }
    return labels[type]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Reports Center
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Generate, schedule, and manage financial reports with AI insights
          </p>
        </div>
        <div className="flex items-center gap-2">
          {activeTab === 'reports' && (
            <button
              onClick={() => setActiveTab('templates')}
              className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Generate Report
            </button>
          )}
          {activeTab === 'schedules' && onCreateSchedule && (
            <button
              onClick={onCreateSchedule}
              className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Schedule
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700">
        <nav className="flex space-x-8">
          {[
            { id: 'reports', label: 'Reports', icon: FileText },
            { id: 'templates', label: 'Templates', icon: FileText },
            { id: 'schedules', label: 'Schedules', icon: Calendar },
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
        {activeTab === 'reports' && (
          <div className="space-y-4">
            {reports.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                <FileText className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  No Reports Yet
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Generate your first report using a template
                </p>
                <button
                  onClick={() => setActiveTab('templates')}
                  className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium"
                >
                  Browse Templates
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(report.status)}
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {getTypeLabel(report.type)}
                        </span>
                      </div>
                      <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded">
                        <MoreVertical className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                      {report.title}
                    </h3>
                    <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(report.generatedAt)}</span>
                      </div>
                      {report.fileSize && (
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          <span>{formatFileSize(report.fileSize)}</span>
                          {report.pageCount && <span>• {report.pageCount} pages</span>}
                        </div>
                      )}
                      {report.aiInsights && (
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded text-xs">
                            AI Insights
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {report.status === 'completed' && (
                        <>
                          {onViewReport && (
                            <button
                              onClick={() => onViewReport(report.id)}
                              className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-medium flex items-center justify-center gap-2"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                          )}
                          {onDownloadReport && (
                            <button
                              onClick={() => onDownloadReport(report.id)}
                              className="flex-1 px-3 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium flex items-center justify-center gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Download
                            </button>
                          )}
                        </>
                      )}
                      {report.status === 'generating' && (
                        <div className="flex-1 px-3 py-2 text-sm text-slate-600 dark:text-slate-400 flex items-center justify-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Generating...
                        </div>
                      )}
                      {report.status === 'failed' && (
                        <div className="flex-1 px-3 py-2 text-sm text-red-600 dark:text-red-400">
                          Generation failed
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => (
              <div
                key={template.id}
                className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedTemplate(template.id)
                  onGenerateReport?.(template.id, {})
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {template.name}
                    </h3>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {getTypeLabel(template.type)}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  {template.description}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {template.sections.length} sections
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'schedules' && (
          <div className="space-y-4">
            {schedules.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                <Calendar className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  No Scheduled Reports
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Set up automatic report generation
                </p>
                {onCreateSchedule && (
                  <button
                    onClick={onCreateSchedule}
                    className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 text-sm font-medium"
                  >
                    Create Schedule
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {schedules.map((schedule) => (
                  <div
                    key={schedule.id}
                    className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {schedule.name}
                          </h3>
                          {schedule.isActive ? (
                            <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-xs font-medium">
                              Active
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                              Paused
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                          {getTypeLabel(schedule.reportType)} • {schedule.frequency}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                              Last Generated
                            </div>
                            <div className="text-slate-900 dark:text-white">
                              {schedule.lastGenerated
                                ? formatDate(schedule.lastGenerated)
                                : 'Never'}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                              Next Generation
                            </div>
                            <div className="text-slate-900 dark:text-white">
                              {schedule.nextGeneration
                                ? formatDate(schedule.nextGeneration)
                                : 'Not scheduled'}
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <Mail className="w-4 h-4" />
                          <span>{schedule.recipients.length} recipient(s)</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {onEditSchedule && (
                          <button
                            onClick={() => onEditSchedule(schedule.id)}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
                          >
                            <Settings className="w-4 h-4 text-slate-400" />
                          </button>
                        )}
                        {onDeleteSchedule && (
                          <button
                            onClick={() => onDeleteSchedule(schedule.id)}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
