import { useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import './StockCard.css'

// Mapping des symboles vers les domaines pour les logos via Google Favicon API
const symbolToDomain = {
  // Actions US
  AAPL: 'apple.com',
  MSFT: 'microsoft.com',
  GOOGL: 'google.com',
  TSLA: 'tesla.com',
  NVDA: 'nvidia.com',
  AMD: 'amd.com',
  AMZN: 'amazon.com',
  META: 'facebook.com',
  NFLX: 'netflix.com',
  DIS: 'disney.com',
  PYPL: 'paypal.com',
  INTC: 'intel.com',
  CSCO: 'cisco.com',
  ORCL: 'oracle.com',
  IBM: 'ibm.com',
  CRM: 'salesforce.com',
  ADBE: 'adobe.com',
  // Actions FR/EU
  LVMH: 'lvmh.com',
  TTE: 'totalenergies.com',
  OR: 'loreal.com',
  MC: 'lvmh.com',
  SAN: 'sanofi.com',
  BNP: 'bnpparibas.com',
  AIR: 'airbus.com',
  SAP: 'sap.com',
  // ETFs
  SPY: 'ssga.com',
  QQQ: 'invesco.com',
  VTI: 'vanguard.com',
  IWM: 'ishares.com',
  EFA: 'ishares.com',
  VWO: 'vanguard.com',
  BND: 'vanguard.com',
  GLD: 'ssga.com',
  VOO: 'vanguard.com',
  VEA: 'vanguard.com',
  AGG: 'ishares.com',
}

// Utilise l'API Google Favicon pour obtenir les logos
const getLogoUrl = (symbol) => {
  const domain = symbolToDomain[symbol]
  return domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128` : null
}

const StockCard = ({ stock, onClick, showVolume = false }) => {
  const [imgError, setImgError] = useState(false)
  const isPositive = stock.change >= 0

  // Generate a consistent color based on symbol
  const getSymbolColor = (symbol) => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F']
    const index = symbol.charCodeAt(0) % colors.length
    return colors[index]
  }

  const symbolColor = getSymbolColor(stock.symbol)
  const logoUrl = getLogoUrl(stock.symbol)

  return (
    <div className="stock-card touch-scale" onClick={onClick}>
      <div className="stock-left">
        <div className="stock-avatar" style={{ background: !logoUrl || imgError ? `linear-gradient(135deg, ${symbolColor}40, ${symbolColor}20)` : '#fff' }}>
          {logoUrl && !imgError ? (
            <img 
              src={logoUrl} 
              alt={stock.symbol}
              className="stock-logo"
              onError={() => setImgError(true)}
            />
          ) : (
            <span style={{ color: symbolColor }}>{stock.symbol.charAt(0)}</span>
          )}
        </div>
        <div className="stock-info">
          <div className="stock-symbol">{stock.symbol}</div>
          <div className="stock-name">{stock.name}</div>
        </div>
      </div>
      <div className="stock-right">
        <div className="stock-price">{stock.price.toFixed(2)}€</div>
        <div className={`stock-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%</span>
        </div>
        {showVolume && stock.volume && (
          <div className="stock-volume">{stock.volume}</div>
        )}
      </div>
    </div>
  )
}

export default StockCard
