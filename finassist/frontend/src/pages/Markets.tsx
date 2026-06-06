import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line
} from 'recharts'

const stocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 189.30, change: 2.14, changePct: 1.14, volume: '52.3M', mktCap: '2.94T', sector: 'Technology' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 374.50, change: 6.88, changePct: 1.87, volume: '23.1M', mktCap: '2.78T', sector: 'Technology' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 487.21, change: -4.56, changePct: -0.93, volume: '41.7M', mktCap: '1.20T', sector: 'Technology' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change: 0.79, changePct: 0.56, volume: '18.4M', mktCap: '1.80T', sector: 'Technology' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.25, change: 5.53, changePct: 3.21, volume: '34.2M', mktCap: '1.85T', sector: 'Consumer' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.42, change: 10.22, changePct: 4.29, volume: '89.5M', mktCap: '790B', sector: 'Consumer' },
  { symbol: 'META', name: 'Meta Platforms', price: 502.34, change: -3.14, changePct: -0.62, volume: '15.3M', mktCap: '1.28T', sector: 'Technology' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 192.47, change: 1.23, changePct: 0.64, volume: '8.7M', mktCap: '555B', sector: 'Finance' },
  { symbol: 'V', name: 'Visa Inc.', price: 256.80, change: -0.87, changePct: -0.34, volume: '6.2M', mktCap: '523B', sector: 'Finance' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 158.93, change: 0.45, changePct: 0.28, volume: '5.4M', mktCap: '382B', sector: 'Healthcare' },
]

const chartData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  AAPL: 180 + Math.sin(i * 0.3) * 10 + i * 0.3,
  MSFT: 360 + Math.cos(i * 0.25) * 15 + i * 0.5,
  NVDA: 470 + Math.sin(i * 0.4) * 20 - i * 0.2,
}))

const indices = [
  { name: 'S&P 500', value: '5,234.18', change: '+0.82%', up: true },
  { name: 'NASDAQ', value: '16,384.47', change: '+1.14%', up: true },
  { name: 'DOW', value: '39,127.80', change: '-0.21%', up: false },
  { name: 'VIX', value: '14.23', change: '-2.18%', up: false },
]

export default function Markets() {
  const [search, setSearch] = useState('')
  const [sector, setSector] = useState('All')
  const sectors = ['All', 'Technology', 'Finance', 'Healthcare', 'Consumer']

  const filtered = stocks.filter(s =>
    (sector === 'All' || s.sector === sector) &&
    (s.symbol.includes(search.toUpperCase()) || s.name.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <>
      <header className="header">
        <div className="header-title">
          <h1>Markets</h1>
          <p>Real-time market data and stock analysis</p>
        </div>
        <div className="header-actions">
          <div className="status-bar">
            <span className="pulse-dot"></span>
            Live Data
          </div>
          <div className="icon-btn">🔄</div>
        </div>
      </header>

      <div className="page-body">
        {/* Market Indices */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
          {indices.map(idx => (
            <div className="card" key={idx.name} style={{ padding: '16px 20px' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>{idx.name}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace', marginBottom: 4 }}>{idx.value}</div>
              <span className={`tag ${idx.up ? 'tag-green' : 'tag-red'}`}>{idx.change}</span>
            </div>
          ))}
        </div>

        {/* Price Chart */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="section-header">
            <div>
              <div className="section-title">Price Comparison</div>
              <div className="section-subtitle">AAPL vs MSFT vs NVDA — 30 days</div>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: 12, alignItems: 'center' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 12, height: 3, background: '#3b82f6', display: 'inline-block', borderRadius: 2 }}></span>AAPL</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 12, height: 3, background: '#10b981', display: 'inline-block', borderRadius: 2 }}></span>MSFT</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 12, height: 3, background: '#8b5cf6', display: 'inline-block', borderRadius: 2 }}></span>NVDA</span>
            </div>
          </div>
          <div className="chart-wrapper" style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10 }} />
                <Line type="monotone" dataKey="AAPL" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="MSFT" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="NVDA" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock Table */}
        <div className="card">
          <div className="section-header">
            <div className="section-title">Watchlist</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <input
                className="input"
                style={{ width: 200, padding: '8px 12px' }}
                placeholder="Search stocks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <div style={{ display: 'flex', gap: 6 }}>
                {sectors.map(s => (
                  <button
                    key={s}
                    className={`btn ${sector === s ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ padding: '6px 12px', fontSize: 12 }}
                    onClick={() => setSector(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Price</th>
                <th>Change</th>
                <th>% Change</th>
                <th>Volume</th>
                <th>Market Cap</th>
                <th>Sector</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.symbol}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: 13, fontFamily: 'JetBrains Mono, monospace' }}>{s.symbol}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.name}</div>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'JetBrains Mono, monospace' }}>${s.price.toFixed(2)}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', color: s.change >= 0 ? 'var(--accent-green)' : 'var(--accent-red)', fontWeight: 600 }}>
                    {s.change >= 0 ? '+' : ''}{s.change.toFixed(2)}
                  </td>
                  <td>
                    <span className={`tag ${s.changePct >= 0 ? 'tag-green' : 'tag-red'}`}>
                      {s.changePct >= 0 ? '▲' : '▼'} {Math.abs(s.changePct)}%
                    </span>
                  </td>
                  <td>{s.volume}</td>
                  <td>{s.mktCap}</td>
                  <td><span className="tag tag-blue">{s.sector}</span></td>
                  <td>
                    <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}>Trade</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
