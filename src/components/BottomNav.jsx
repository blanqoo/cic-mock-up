import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, TrendingUp, Shield } from 'lucide-react'
import './BottomNav.css'

const BottomNav = ({ onDoubleClickHome }) => {
  const location = useLocation()
  const lastClickTime = useRef(0)

  const getTabFromPath = (path) => {
    if (path === '/') return 'accueil'
    if (path === '/market') return 'marche'
    if (path === '/insurance') return 'assurance'
    return null
  }

  const currentTab = getTabFromPath(location.pathname)

  const handleHomeClick = (e) => {
    const now = Date.now()
    const timeDiff = now - lastClickTime.current
    
    if (timeDiff < 300 && timeDiff > 0) {
      // Double click detected
      e.preventDefault()
      if (onDoubleClickHome) {
        onDoubleClickHome()
      }
    }
    
    lastClickTime.current = now
  }

  const navItems = [
    { id: 'accueil', icon: Home, label: 'Accueil', path: '/' },
    { id: 'marche', icon: TrendingUp, label: 'Marché', path: '/market' },
    { id: 'assurance', icon: Shield, label: 'Assurances', path: '/insurance' },
  ]

  return (
    <nav className="bottom-nav">
      <div className="nav-container">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentTab === item.id
          
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={item.id === 'accueil' ? handleHomeClick : undefined}
            >
              <div className="nav-icon-wrapper">
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <span className="nav-label">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav
