import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import ProcurementFlow from './pages/ProcurementFlow'
import AuditTrail from './pages/AuditTrail'
import LocusIntegration from './pages/LocusIntegration'

function App() {
  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/flow" element={<ProcurementFlow />} />
          <Route path="/audit" element={<AuditTrail />} />
          <Route path="/locus" element={<LocusIntegration />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  )
}

export default App