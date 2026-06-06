const reports = [
  { name: 'Portfolio Summary - May 2026', date: '2026-05-31', type: 'Monthly', status: 'Ready' },
  { name: 'Risk Analysis Report', date: '2026-05-28', type: 'Analysis', status: 'Ready' },
  { name: 'Tax Report Q1 2026', date: '2026-04-01', type: 'Tax', status: 'Ready' },
  { name: 'Performance Benchmark', date: '2026-03-15', type: 'Analysis', status: 'Ready' },
]

export default function Reports() {
  return (
    <>
      <header className="header">
        <div className="header-title"><h1>Reports</h1><p>Generate and download financial reports</p></div>
        <div className="header-actions">
          <button className="btn btn-primary">📄 Generate Report</button>
        </div>
      </header>
      <div className="page-body">
        <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
          <div className="metric-card blue"><div className="metric-icon blue">📄</div><div className="metric-label">Total Reports</div><div className="metric-value">12</div></div>
          <div className="metric-card green"><div className="metric-icon green">✅</div><div className="metric-label">Ready to Download</div><div className="metric-value">4</div></div>
          <div className="metric-card purple"><div className="metric-icon purple">📅</div><div className="metric-label">This Month</div><div className="metric-value">3</div></div>
        </div>
        <div className="card">
          <div className="section-header"><div className="section-title">Your Reports</div></div>
          <table className="data-table">
            <thead><tr><th>Report Name</th><th>Date</th><th>Type</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {reports.map((r, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>📊 {r.name}</td>
                  <td>{r.date}</td>
                  <td><span className="tag tag-blue">{r.type}</span></td>
                  <td><span className="tag tag-green">✓ {r.status}</span></td>
                  <td><button className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: 12 }}>⬇ Download</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
