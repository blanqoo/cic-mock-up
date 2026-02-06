import { TrendingUp, TrendingDown, Sparkles } from 'lucide-react'
import './PortfolioCard.css'

const PortfolioCard = ({ value, change, changePercent }) => {
  const isPositive = change >= 0

  return (
    <div className="portfolio-card">
      <div className="portfolio-card-bg"></div>
      <div className="portfolio-card-content">
        <div className="portfolio-header">
          <div className="portfolio-label-wrapper">
            <Sparkles size={14} className="sparkle-icon" />
            <span className="portfolio-label">Portefeuille Total</span>
          </div>
          <div className="portfolio-badge">PRO</div>
        </div>
        
        <div className="portfolio-value-wrapper">
          <span className="portfolio-currency">€</span>
          <span className="portfolio-value">
            {value.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
        
        <div className="portfolio-stats">
          <div className={`portfolio-change ${isPositive ? 'positive' : 'negative'}`}>
            <div className="change-icon-wrapper">
              {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            </div>
            <span className="change-amount">
              {isPositive ? '+' : ''}{change.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
            </span>
            <span className="change-percent">
              ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
            </span>
          </div>
          <span className="change-period">Aujourd'hui</span>
        </div>
      </div>
      
      <div className="portfolio-decoration">
        <div className="deco-circle deco-1"></div>
        <div className="deco-circle deco-2"></div>
        <div className="deco-line"></div>
      </div>
    </div>
  )
}

export default PortfolioCard
