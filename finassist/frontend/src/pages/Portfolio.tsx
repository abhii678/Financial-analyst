export default function Portfolio() {
  const holdings = [
    { symbol: 'AAPL', shares: 45, avgCost: 165.20, current: 189.30, value: 8518.50, gain: 1084.50 },
    { symbol: 'MSFT', shares: 28, avgCost: 320.10, current: 374.50, value: 10486.00, gain: 1523.20 },
    { symbol: 'NVDA', shares: 15, avgCost: 420.00, current: 487.21, value: 7308.15, gain: 1008.15 },
    { symbol: 'GOOGL', shares: 32, avgCost: 128.50, current: 141.80, value: 4537.60, gain: 425.60 },
    { symbol: 'AMZN', shares: 20, avgCost: 155.00, current: 178.25, value: 3565.00, gain: 465.00 },
  ]
  return (
    <>
      <header className="header">
        <div className="header-title"><h1>Portfolio</h1><p>Manage your positions</p></div>
        <div className="header-actions">
          <button className="btn btn-primary">+ New Position</button>
        </div>
      </header>
      <div className="page-body">
        <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          <div className="metric-card blue"><div className="metric-icon blue">💼</div><div className="metric-label">Portfolio Value</div><div className="metric-value">$34,415</div><div className="metric-change up">↑ +12.4% overall</div></div>
          <div className="metric-card green"><div className="metric-icon green">📈</div><div className="metric-label">Total Gain</div><div className="metric-value" style={{color:'var(--accent-green)'}}>+$4,506</div><div className="metric-change up">↑ Unrealized P&L</div></div>
          <div className="metric-card purple"><div className="metric-icon purple">🔢</div><div className="metric-label">Positions</div><div className="metric-value">5</div><div className="metric-change" style={{color:'var(--text-secondary)'}}>Active holdings</div></div>
        </div>
        <div className="card">
          <div className="section-header"><div className="section-title">Holdings</div></div>
          <table className="data-table">
            <thead><tr><th>Symbol</th><th>Shares</th><th>Avg Cost</th><th>Current</th><th>Value</th><th>Gain/Loss</th></tr></thead>
            <tbody>
              {holdings.map(h => (
                <tr key={h.symbol}>
                  <td><div style={{fontWeight:700,color:'var(--text-primary)',fontFamily:'JetBrains Mono,monospace'}}>{h.symbol}</div></td>
                  <td style={{fontFamily:'JetBrains Mono,monospace'}}>{h.shares}</td>
                  <td style={{fontFamily:'JetBrains Mono,monospace'}}>${h.avgCost.toFixed(2)}</td>
                  <td style={{fontFamily:'JetBrains Mono,monospace'}}>${h.current.toFixed(2)}</td>
                  <td style={{fontWeight:600,color:'var(--text-primary)',fontFamily:'JetBrains Mono,monospace'}}>${h.value.toLocaleString()}</td>
                  <td><span className="tag tag-green">+${h.gain.toFixed(2)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
