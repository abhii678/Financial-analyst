import { useState, useEffect } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts'

// ---- Mock Data ----
const portfolioHistory = [
  { date: 'Jan', value: 84000 }, { date: 'Feb', value: 87500 }, { date: 'Mar', value: 83200 },
  { date: 'Apr', value: 91400 }, { date: 'May', value: 96800 }, { date: 'Jun', value: 93100 },
  { date: 'Jul', value: 101300 }, { date: 'Aug', value: 108700 }, { date: 'Sep', value: 104500 },
  { date: 'Oct', value: 112900 }, { date: 'Nov', value: 118400 }, { date: 'Dec', value: 124650 },
]

const sectorData = [
  { name: 'Technology', value: 38, color: '#3b82f6' },
  { name: 'Finance', value: 22, color: '#10b981' },
  { name: 'Healthcare', value: 15, color: '#8b5cf6' },
  { name: 'Energy', value: 12, color: '#f59e0b' },
  { name: 'Consumer', value: 13, color: '#06b6d4' },
]

const topHoldings = [
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 45, price: 189.30, change: 2.14, value: 8518.50 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 28, price: 374.50, change: 1.87, value: 10486.00 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 15, price: 487.21, change: -0.93, value: 7308.15 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 32, price: 141.80, change: 0.56, value: 4537.60 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 20, price: 178.25, change: 3.21, value: 3565.00 },
]

const recentActivity = [
  { type: 'buy', symbol: 'NVDA', shares: 5, price: 487.21, time: '2h ago' },
  { type: 'sell', symbol: 'META', shares: 10, price: 502.34, time: '1d ago' },
  { type: 'buy', symbol: 'AAPL', shares: 15, price: 185.90, time: '2d ago' },
  { type: 'dividend', symbol: 'MSFT', amount: 84.50, time: '3d ago' },
]

const gainersData = [
  { symbol: 'NVDA', change: 5.82 }, { symbol: 'TSLA', change: 4.21 },
  { symbol: 'AMZN', change: 3.21 }, { symbol: 'GOOGL', change: 2.14 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px' }}>
        <p style={{ color: '#94a3b8', fontSize: 11, marginBottom: 4 }}>{label}</p>
        <p style={{ color: '#f1f5f9', fontSize: 16, fontWeight: 700 }}>
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    const target = 124650
    const duration = 1200
    const steps = 60
    const increment = target / steps
    let current = 0
    const interval = setInterval(() => {
      current += increment
      if (current >= target) { setAnimatedValue(target); clearInterval(interval) }
      else setAnimatedValue(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-title">
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your financial overview.</p>
        </div>
        <div className="header-actions">
          <div className="status-bar">
            <span className="pulse-dot"></span>
            Markets Open
          </div>
          <button className="btn btn-primary">+ Add Position</button>
          <div className="icon-btn" title="Notifications">🔔</div>
        </div>
      </header>

      <div className="page-body">
        {/* Metrics */}
        <div className="metrics-grid">
          <div className="metric-card blue">
            <div className="metric-icon blue">💰</div>
            <div className="metric-label">Total Portfolio Value</div>
            <div className="metric-value">${animatedValue.toLocaleString()}</div>
            <div className="metric-change up">↑ +$8,230 (7.07%) this month</div>
          </div>
          <div className="metric-card green">
            <div className="metric-icon green">📈</div>
            <div className="metric-label">Total Gain / Loss</div>
            <div className="metric-value" style={{ color: 'var(--accent-green)' }}>+$24,650</div>
            <div className="metric-change up">↑ All-time return: +24.6%</div>
          </div>
          <div className="metric-card purple">
            <div className="metric-icon purple">🎯</div>
            <div className="metric-label">Day's Change</div>
            <div className="metric-value" style={{ color: 'var(--accent-green)' }}>+$1,842</div>
            <div className="metric-change up">↑ +1.50% today</div>
          </div>
          <div className="metric-card orange">
            <div className="metric-icon orange">💎</div>
            <div className="metric-label">Available Cash</div>
            <div className="metric-value">$12,480</div>
            <div className="metric-change" style={{ color: 'var(--text-secondary)' }}>Ready to invest</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid-6040" style={{ marginBottom: 20 }}>
          {/* Portfolio History */}
          <div className="card">
            <div className="section-header">
              <div>
                <div className="section-title">Portfolio Performance</div>
                <div className="section-subtitle">12-month value history</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['1M','3M','6M','1Y'].map(t => (
                  <button key={t} className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}>{t}</button>
                ))}
              </div>
            </div>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={portfolioHistory}>
                  <defs>
                    <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fill="url(#portfolioGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sector Allocation */}
          <div className="card">
            <div className="section-header">
              <div>
                <div className="section-title">Sector Allocation</div>
                <div className="section-subtitle">Portfolio breakdown</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <PieChart width={160} height={160}>
                <Pie data={sectorData} cx={75} cy={75} innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                  {sectorData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </div>
            {sectorData.map(s => (
              <div className="allocation-item" key={s.name}>
                <div className="alloc-dot" style={{ background: s.color }} />
                <span className="alloc-name">{s.name}</span>
                <span className="alloc-pct">{s.value}%</span>
                <div className="alloc-bar-bg">
                  <div className="alloc-bar" style={{ width: `${s.value}%`, background: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Holdings & Activity */}
        <div className="grid-6040">
          {/* Top Holdings */}
          <div className="card">
            <div className="section-header">
              <div>
                <div className="section-title">Top Holdings</div>
                <div className="section-subtitle">Your largest positions</div>
              </div>
              <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }}>View All</button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Shares</th>
                  <th>Price</th>
                  <th>Change</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {topHoldings.map(h => (
                  <tr key={h.symbol}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{h.symbol}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{h.name}</div>
                    </td>
                    <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>{h.shares}</td>
                    <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>${h.price.toFixed(2)}</td>
                    <td>
                      <span className={`tag ${h.change >= 0 ? 'tag-green' : 'tag-red'}`}>
                        {h.change >= 0 ? '↑' : '↓'} {Math.abs(h.change)}%
                      </span>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace' }}>
                      ${h.value.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Activity + Top Gainers */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <div className="section-header">
                <div className="section-title">Recent Activity</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {recentActivity.map((a, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: i < recentActivity.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <span style={{ fontSize: 18 }}>
                      {a.type === 'buy' ? '🟢' : a.type === 'sell' ? '🔴' : '💸'}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                        {a.type === 'dividend' ? `Dividend from ${a.symbol}` : `${a.type.charAt(0).toUpperCase() + a.type.slice(1)} ${a.shares} ${a.symbol}`}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.time}</div>
                    </div>
                    <span className={`tag ${a.type === 'buy' ? 'tag-green' : a.type === 'sell' ? 'tag-red' : 'tag-blue'}`}>
                      {a.type === 'dividend' ? `+$${(a as any).amount}` : `$${((a as any).price * (a as any).shares).toFixed(2)}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="section-header">
                <div className="section-title">Top Gainers Today</div>
              </div>
              <div className="chart-wrapper" style={{ height: 120 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gainersData} barSize={28}>
                    <XAxis dataKey="symbol" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                    <Tooltip formatter={(v: any) => [`+${v}%`, 'Change']} contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }} />
                    <Bar dataKey="change" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
