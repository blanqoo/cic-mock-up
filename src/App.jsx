import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Market from './pages/Market'
import StockDetail from './pages/StockDetail'
import AccountDetail from './pages/AccountDetail'
import Transfer from './pages/Transfer'
import Card from './pages/Card'
import Documents from './pages/Documents'
import Insurance from './pages/Insurance'
import InsuranceDetail from './pages/InsuranceDetail'
import Advisor from './pages/Advisor'
import BottomNav from './components/BottomNav'
import Tutorial from './components/Tutorial'
import './App.css'

function AppContent() {
  const location = useLocation()
  const [showTutorial, setShowTutorial] = useState(false)
  const isInsuranceDetail = location.pathname.startsWith('/insurance/') && location.pathname !== '/insurance'
  const showBottomNav = !location.pathname.startsWith('/stock/') && 
    !location.pathname.startsWith('/account/') && 
    !location.pathname.startsWith('/transfer') &&
    !location.pathname.startsWith('/card') &&
    !location.pathname.startsWith('/documents') &&
    !location.pathname.startsWith('/advisor') &&
    !isInsuranceDetail

  const handleStartTutorial = () => {
    setShowTutorial(true)
  }

  const handleCloseTutorial = () => {
    setShowTutorial(false)
  }

  return (
    <div className={`app ${!showBottomNav ? 'no-bottom-nav' : ''}`}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/market" element={<Market />} />
        <Route path="/stock/:symbol" element={<StockDetail />} />
        <Route path="/account/:type" element={<AccountDetail />} />
        <Route path="/transfer" element={<Transfer />} />
        <Route path="/card" element={<Card />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/insurance" element={<Insurance />} />
        <Route path="/insurance/:id" element={<InsuranceDetail />} />
        <Route path="/advisor" element={<Advisor />} />
      </Routes>
      {showBottomNav && <BottomNav onDoubleClickHome={handleStartTutorial} />}
      <Tutorial isActive={showTutorial} onClose={handleCloseTutorial} />
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
