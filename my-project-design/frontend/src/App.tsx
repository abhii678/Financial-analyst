import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/Layout'
import AIAnalystPage from '@/pages/AIAnalystPage'
import MarketDashboardPage from '@/pages/MarketDashboardPage'
import PortfolioDashboardPage from '@/pages/PortfolioDashboardPage'
import ReportsCenterPage from '@/pages/ReportsCenterPage'
import AIEvaluationSafetyPage from '@/pages/AIEvaluationSafetyPage'
import DataIngestionPage from '@/pages/DataIngestionPage'

function App() {
  return (
    <Routes>
      {/* Redirect root and auth pages straight to market dashboard */}
      <Route path="/" element={<Navigate to="/market" replace />} />
      <Route path="/login" element={<Navigate to="/market" replace />} />
      <Route path="/register" element={<Navigate to="/market" replace />} />

      <Route
        path="/*"
        element={
          <Layout>
            <Routes>
              <Route path="/market" element={<MarketDashboardPage />} />
              <Route path="/ai-analyst" element={<AIAnalystPage />} />
              <Route path="/portfolio" element={<PortfolioDashboardPage />} />
              <Route path="/reports" element={<ReportsCenterPage />} />
              <Route path="/safety" element={<AIEvaluationSafetyPage />} />
              <Route path="/data" element={<DataIngestionPage />} />
              <Route path="*" element={<Navigate to="/market" replace />} />
            </Routes>
          </Layout>
        }
      />
    </Routes>
  )
}

export default App
