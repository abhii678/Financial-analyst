import React, { useState, useRef, useEffect } from 'react'
import {
  Send,
  Bot,
  User,
  ChevronDown,
  ChevronUp,
  FileText,
  TrendingUp,
  Loader2
} from 'lucide-react'
import type {
  ChatMessage,
  ReasoningStep,
  DataCitation
} from '@/product/sections/ai-analyst/types'

interface AIAnalystProps {
  messages: ChatMessage[]
  conversations?: Array<{
    id: string
    title: string
    updatedAt: string
  }>
  onSendMessage: (message: string) => void
  onSelectConversation?: (conversationId: string) => void
  onCreateConversation?: () => void
  isLoading?: boolean
}

export function AIAnalyst({
  messages,
  conversations = [],
  onSendMessage,
  onSelectConversation,
  onCreateConversation,
  isLoading = false,
}: AIAnalystProps) {
  const [inputValue, setInputValue] = useState('')
  const [expandedReasoning, setExpandedReasoning] = useState<Set<string>>(new Set())
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim())
      setInputValue('')
      if (inputRef.current) {
        inputRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const toggleReasoning = (messageId: string) => {
    setExpandedReasoning(prev => {
      const next = new Set(prev)
      if (next.has(messageId)) {
        next.delete(messageId)
      } else {
        next.add(messageId)
      }
      return next
    })
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const ReasoningChain = ({ steps, messageId }: { steps: ReasoningStep[]; messageId: string }) => {
    const isExpanded = expandedReasoning.has(messageId)

    return (
      <div className="mt-3 border-t border-slate-200 dark:border-slate-700 pt-3">
        <button
          onClick={() => toggleReasoning(messageId)}
          className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          <span>Show Reasoning Chain ({steps.length} steps)</span>
        </button>
        {isExpanded && (
          <div className="mt-3 space-y-3">
            {steps.map((step, idx) => (
              <div key={idx} className="pl-4 border-l-2 border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    Step {step.step}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                  {step.description}
                </p>
                {step.dataUsed && step.dataUsed.length > 0 && (
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="font-medium">Data used:</span> {step.dataUsed.join(', ')}
                  </div>
                )}
                {step.conclusion && (
                  <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-1">
                    → {step.conclusion}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  const DataCitations = ({ citations }: { citations: DataCitation[] }) => {
    if (citations.length === 0) return null

    return (
      <div className="mt-3 border-t border-slate-200 dark:border-slate-700 pt-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
          <FileText className="w-3 h-3" />
          Data Sources
        </div>
        <div className="space-y-1">
          {citations.map((citation, idx) => (
            <div key={idx} className="text-xs text-slate-500 dark:text-slate-400 pl-4">
              <span className="font-medium">{citation.source}:</span> {citation.data}
              {citation.timestamp && (
                <span className="ml-2 text-slate-400 dark:text-slate-500">
                  ({new Date(citation.timestamp).toLocaleDateString()})
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full max-h-[800px] bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <Bot className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">AI Analyst</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ask questions about markets, stocks, and portfolios
            </p>
          </div>
        </div>
        {conversations.length > 0 && (
          <select
            onChange={(e) => onSelectConversation?.(e.target.value)}
            className="px-3 py-1.5 text-sm border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="">New Conversation</option>
            {conversations.map(conv => (
              <option key={conv.id} value={conv.id}>
                {conv.title}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <Bot className="w-12 h-12 text-slate-400 dark:text-slate-500 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              Start a Conversation
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mb-6">
              Ask me anything about market trends, stock analysis, portfolio performance, or financial indicators.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-lg">
              {[
                "How is the technology sector performing?",
                "Analyze my portfolio performance",
                "Compare AAPL and MSFT",
                "Explain the Sharpe ratio"
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputValue(suggestion)
                    setTimeout(() => handleSend(), 100)
                  }}
                  className="px-4 py-2 text-sm text-left border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'
              }`}
          >
            {message.type === 'assistant' && (
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-lg p-4 ${message.type === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                }`}
            >
              {message.type === 'assistant' && message.confidenceScore !== undefined && (
                <div className="flex items-center gap-2 mb-2 text-xs">
                  <TrendingUp className="w-3 h-3" />
                  <span className="text-slate-500 dark:text-slate-400">
                    Confidence: {(message.confidenceScore * 100).toFixed(0)}%
                  </span>
                </div>
              )}
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div className="whitespace-pre-wrap">{message.content}</div>
              </div>
              {message.reasoningChain && message.reasoningChain.length > 0 && (
                <ReasoningChain steps={message.reasoningChain} messageId={message.id} />
              )}
              {message.dataCitations && message.dataCitations.length > 0 && (
                <DataCitations citations={message.dataCitations} />
              )}
              <div className="mt-2 text-xs opacity-70">
                {formatTimestamp(message.timestamp)}
              </div>
            </div>
            {message.type === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                <User className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600 dark:text-blue-400" />
                <span className="text-sm text-slate-600 dark:text-slate-400">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex gap-2">
          <textarea
            ref={inputRef}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              e.target.style.height = 'auto'
              e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`
            }}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about markets, stocks, or portfolios..."
            className="flex-1 px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent max-h-[120px]"
            rows={1}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isLoading}
            className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Press Enter to send, Shift+Enter for new line
        </div>
      </div>
    </div>
  )
}
