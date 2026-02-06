import { useState } from 'react'
import { Bell, Menu, ChevronLeft, X, TrendingUp, TrendingDown, DollarSign, AlertCircle, Gift, BarChart3, Clock } from 'lucide-react'
import './Header.css'

const Header = ({ title, showBack = false, onBack }) => {
  const [showNotifications, setShowNotifications] = useState(false)

  const notifications = [
    {
      id: 1,
      type: 'dividend',
      icon: DollarSign,
      title: 'Dividende reçu',
      message: 'Vous avez reçu 12,50€ de dividendes de Apple (AAPL)',
      time: 'Il y a 2h',
      unread: true,
      color: '#00B894'
    },
    {
      id: 2,
      type: 'performance',
      icon: TrendingUp,
      title: 'Performance +5%',
      message: 'Votre portefeuille a gagné 5% cette semaine 🎉',
      time: 'Il y a 5h',
      unread: true,
      color: '#00B894'
    },
    {
      id: 3,
      type: 'alert',
      icon: AlertCircle,
      title: 'Alerte de prix',
      message: 'TSLA a atteint votre objectif de 250€',
      time: 'Hier',
      unread: true,
      color: '#006B6B'
    },
    {
      id: 4,
      type: 'drop',
      icon: TrendingDown,
      title: 'Baisse significative',
      message: 'NVDA a baissé de -3.2% aujourd\'hui',
      time: 'Hier',
      unread: false,
      color: '#E63946'
    },
    {
      id: 5,
      type: 'recurring',
      icon: Clock,
      title: 'Investissement programmé',
      message: 'Votre achat mensuel de 100€ sur MSFT a été exécuté',
      time: 'Il y a 2 jours',
      unread: false,
      color: '#006B6B'
    },
    {
      id: 6,
      type: 'bonus',
      icon: Gift,
      title: 'Bonus de parrainage',
      message: 'Vous avez reçu 20€ grâce à votre filleul !',
      time: 'Il y a 3 jours',
      unread: false,
      color: '#D4A012'
    },
    {
      id: 7,
      type: 'report',
      icon: BarChart3,
      title: 'Rapport mensuel',
      message: 'Votre rapport de performance de décembre est disponible',
      time: 'Il y a 5 jours',
      unread: false,
      color: '#006B6B'
    },
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <>
      <header className="app-header">
        <div className="header-bg"></div>
        <div className="header-content">
          <div className="header-left">
            {showBack && onBack ? (
              <button className="back-btn" onClick={onBack}>
                <ChevronLeft size={24} />
              </button>
            ) : null}
            <div className="logo-container">
              <div className="logo-mark">
                <span className="logo-c">C</span>
                <span className="logo-i">I</span>
                <span className="logo-c2">C</span>
              </div>
              <span className="logo-divider"></span>
              <span className="logo-subtitle">{title || 'Invest'}</span>
            </div>
          </div>
          <div className="header-right">
            <button 
              className="header-btn notification-btn"
              onClick={() => setShowNotifications(true)}
            >
              <Bell size={20} />
              {unreadCount > 0 && <span className="notification-dot"></span>}
            </button>
            <button className="header-btn">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Panneau de notifications */}
      {showNotifications && (
        <div className="notifications-overlay" onClick={() => setShowNotifications(false)}>
          <div className="notifications-panel" onClick={(e) => e.stopPropagation()}>
            <div className="notifications-header">
              <h2>Notifications</h2>
              <button className="close-notifications-btn" onClick={() => setShowNotifications(false)}>
                <X size={20} />
              </button>
            </div>

            {unreadCount > 0 && (
              <div className="notifications-badge-row">
                <span className="unread-badge">{unreadCount} nouvelles</span>
                <button className="mark-all-read">Tout marquer comme lu</button>
              </div>
            )}

            <div className="notifications-list">
              {notifications.map((notif) => {
                const Icon = notif.icon
                return (
                  <div 
                    key={notif.id} 
                    className={`notification-item ${notif.unread ? 'unread' : ''}`}
                  >
                    <div 
                      className="notification-icon"
                      style={{ background: `${notif.color}15`, color: notif.color }}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="notification-content">
                      <div className="notification-title">{notif.title}</div>
                      <div className="notification-message">{notif.message}</div>
                      <div className="notification-time">{notif.time}</div>
                    </div>
                    {notif.unread && <div className="unread-dot"></div>}
                  </div>
                )
              })}
            </div>

            <button className="see-all-notifications-btn">
              Voir toutes les notifications
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Header
