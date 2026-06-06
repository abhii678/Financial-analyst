import { useState } from 'react'

type Message = { role: 'user' | 'ai'; text: string }

const suggestions = [
  'Analyze my portfolio risk',
  'What stocks should I buy?',
  'Explain NVDA recent performance',
  'How is the S&P 500 trending?',
]

export default function AIAnalyst() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: '👋 Hi! I\'m your AI Financial Analyst. Ask me anything about your portfolio, market trends, or specific stocks. I\'ll provide data-driven insights!' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async (text: string) => {
    if (!text.trim()) return
    const q = text.trim()
    setInput('')
    setMessages(m => [...m, { role: 'user', text: q }])
    setLoading(true)
    try {
      const res = await fetch('/api/ai/conversations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: q }) })
      // Fallback mock response if API not available
      setTimeout(() => {
        setMessages(m => [...m, { role: 'ai', text: `📊 Based on current market data: "${q}" — This feature requires an OpenAI API key configured in the backend. The AI analyst will provide real-time analysis once connected.` }])
        setLoading(false)
      }, 1000)
    } catch {
      setMessages(m => [...m, { role: 'ai', text: '⚠️ Backend not connected. Configure your OpenAI API key in backend/.env to enable AI analysis.' }])
      setLoading(false)
    }
  }

  return (
    <>
      <header className="header">
        <div className="header-title"><h1>AI Analyst</h1><p>Powered by GPT-4 with financial reasoning</p></div>
        <div className="header-actions">
          <div className="status-bar"><span className="pulse-dot"></span>AI Ready</div>
        </div>
      </header>
      <div className="page-body" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
        {/* Suggestions */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {suggestions.map(s => (
            <button key={s} className="btn btn-ghost" style={{ fontSize: 12, padding: '6px 12px' }} onClick={() => send(s)}>💡 {s}</button>
          ))}
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14, paddingRight: 4 }}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-message ${m.role}`}>
              <div className={`chat-avatar ${m.role}`}>{m.role === 'ai' ? '🤖' : 'U'}</div>
              <div className={`chat-bubble ${m.role}`}>{m.text}</div>
            </div>
          ))}
          {loading && (
            <div className="chat-message">
              <div className="chat-avatar ai">🤖</div>
              <div className="chat-bubble ai" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <span className="skeleton" style={{ width: 8, height: 8, borderRadius: '50%', display: 'inline-block' }}></span>
                <span className="skeleton" style={{ width: 8, height: 8, borderRadius: '50%', display: 'inline-block', animationDelay: '0.2s' }}></span>
                <span className="skeleton" style={{ width: 8, height: 8, borderRadius: '50%', display: 'inline-block', animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="chat-input-area" style={{ marginTop: 16 }}>
          <textarea
            className="chat-input"
            placeholder="Ask about stocks, portfolio analysis, market trends..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
            rows={1}
          />
          <button className="chat-send-btn" onClick={() => send(input)}>➤</button>
        </div>
      </div>
    </>
  )
}
