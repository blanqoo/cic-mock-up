import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ChartMini from '../components/ChartMini'
import { TrendingUp, TrendingDown, Share2, Star, Building2, Users, DollarSign, BarChart3, X, Minus, Plus, Calendar, Repeat, ChevronRight, Check } from 'lucide-react'
import './StockDetail.css'

const StockDetail = () => {
  const { symbol } = useParams()
  const navigate = useNavigate()
  const [timeframe, setTimeframe] = useState('1D')
  const [activeTab, setActiveTab] = useState('overview')
  const [showTradeModal, setShowTradeModal] = useState(false)
  const [tradeType, setTradeType] = useState('buy') // 'buy' ou 'sell'
  const [orderType, setOrderType] = useState('market') // 'market', 'limit', 'recurring'
  const [quantity, setQuantity] = useState(1)
  const [amount, setAmount] = useState('')
  const [inputMode, setInputMode] = useState('shares') // 'shares' ou 'amount'
  const [recurringFrequency, setRecurringFrequency] = useState('monthly')
  const [recurringDay, setRecurringDay] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)

  const stockData = {
    AAPL: { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50, change: 2.30, changePercent: 1.31, marketCap: '2.8T', volume: '45.2M', pe: 31.2, dividend: 0.24, high52: 198.23, low52: 124.17, about: 'Apple conçoit, fabrique et commercialise des smartphones, ordinateurs, tablettes et accessoires dans le monde entier.' },
    MSFT: { symbol: 'MSFT', name: 'Microsoft Corporation', price: 378.20, change: -1.50, changePercent: -0.39, marketCap: '2.8T', volume: '28.5M', pe: 36.5, dividend: 0.75, high52: 384.30, low52: 245.18, about: 'Microsoft développe et vend des logiciels, services cloud, appareils et solutions dans le monde entier.' },
  }

  const stock = stockData[symbol] || { symbol, name: `${symbol} Inc.`, price: 100.00, change: 1.50, changePercent: 1.50, marketCap: '100B', volume: '10M', pe: 25.0, dividend: 0.50, high52: 120.00, low52: 80.00, about: 'Informations sur la société.' }
  const isPositive = stock.change >= 0

  const stats = [
    { label: 'Cap. Marché', value: stock.marketCap, icon: Building2 },
    { label: 'Volume', value: stock.volume, icon: BarChart3 },
    { label: 'P/E Ratio', value: stock.pe, icon: DollarSign },
    { label: 'Dividende', value: `${stock.dividend}%`, icon: Users },
  ]

  const openTradeModal = (type) => {
    setTradeType(type)
    setShowTradeModal(true)
    setQuantity(1)
    setAmount('')
    setOrderType('market')
    setShowSuccess(false)
  }

  const closeModal = () => {
    setShowTradeModal(false)
    setShowSuccess(false)
  }

  const handleQuantityChange = (delta) => {
    setQuantity(Math.max(1, quantity + delta))
  }

  const getTotalAmount = () => {
    if (inputMode === 'shares') {
      return (quantity * stock.price).toFixed(2)
    }
    return amount || '0.00'
  }

  const getSharesFromAmount = () => {
    if (inputMode === 'amount' && amount) {
      return (parseFloat(amount) / stock.price).toFixed(4)
    }
    return quantity
  }

  const handleConfirmOrder = () => {
    setShowSuccess(true)
    setTimeout(() => {
      closeModal()
    }, 2000)
  }

  const quickAmounts = [50, 100, 250, 500, 1000]

  return (
    <div className="stock-detail">
      <Header title={stock.symbol} showBack={true} onBack={() => navigate(-1)} />
      
      <div className="stock-detail-content">
        <div className="stock-hero">
          <div className="stock-hero-left">
            <h1>{stock.name}</h1>
            <span className="stock-badge">{stock.symbol}</span>
          </div>
          <div className="stock-hero-actions">
            <button className="action-btn"><Star size={20} /></button>
            <button className="action-btn"><Share2 size={20} /></button>
          </div>
        </div>

        <div className="price-card">
          <div className="price-value">{stock.price.toFixed(2)}€</div>
          <div className={`price-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
            <span>{isPositive ? '+' : ''}{stock.change.toFixed(2)}€</span>
            <span className="change-pct">({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)</span>
          </div>
        </div>

        <div className="section-card">
          <div className="section-header">
            <h3>Graphique</h3>
            <div className="timeframe-selector">
              {['1D', '1W', '1M', '3M', '1Y'].map((tf) => (
                <button key={tf} className={`timeframe-btn ${timeframe === tf ? 'active' : ''}`} onClick={() => setTimeframe(tf)}>{tf}</button>
              ))}
            </div>
          </div>
          <ChartMini timeframe={timeframe} />
        </div>

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <stat.icon size={18} className="stat-icon" />
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </div>
          ))}
        </div>

        <div className="tabs-container">
          <div className="tabs">
            {['overview', 'stats', 'news'].map((tab) => (
              <button key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab === 'overview' ? 'Aperçu' : tab === 'stats' ? 'Stats' : 'Actualités'}
              </button>
            ))}
          </div>
          <div className="tab-content">
            {activeTab === 'overview' && <div className="about-section"><h4>À propos</h4><p>{stock.about}</p></div>}
            {activeTab === 'stats' && <div className="stats-detail"><div className="stat-row"><span>52W High</span><span>${stock.high52}</span></div><div className="stat-row"><span>52W Low</span><span>${stock.low52}</span></div></div>}
            {activeTab === 'news' && <div className="news-list"><div className="news-item"><span className="news-source">Bloomberg</span><p>Résultats trimestriels dépassent les attentes</p><span className="news-time">Il y a 2h</span></div></div>}
          </div>
        </div>

      </div>

      {/* Boutons flottants Acheter/Vendre */}
      <div className="floating-trade-buttons">
        <button className="floating-btn sell-btn" onClick={() => openTradeModal('sell')}>
          Vendre
        </button>
        <button className="floating-btn buy-btn" onClick={() => openTradeModal('buy')}>
          Acheter
        </button>
      </div>

      {/* Modal Trading */}
      {showTradeModal && (
        <div className="trade-modal-overlay" onClick={closeModal}>
          <div className="trade-modal" onClick={(e) => e.stopPropagation()}>
            {showSuccess ? (
              <div className="success-screen">
                <div className="success-icon">
                  <Check size={40} />
                </div>
                <h2>Ordre confirmé !</h2>
                <p>
                  {orderType === 'recurring' 
                    ? `Investissement programmé de ${amount || getTotalAmount()}€ configuré`
                    : `${tradeType === 'buy' ? 'Achat' : 'Vente'} de ${getSharesFromAmount()} ${stock.symbol}`
                  }
                </p>
              </div>
            ) : (
              <>
                <div className="trade-modal-header">
                  <div className="trade-type-switch">
                    <button 
                      className={`switch-btn ${tradeType === 'buy' ? 'active buy' : ''}`}
                      onClick={() => setTradeType('buy')}
                    >
                      Acheter
                    </button>
                    <button 
                      className={`switch-btn ${tradeType === 'sell' ? 'active sell' : ''}`}
                      onClick={() => setTradeType('sell')}
                    >
                      Vendre
                    </button>
                  </div>
                  <button className="modal-close-btn" onClick={closeModal}>
                    <X size={20} />
                  </button>
                </div>

                <div className="trade-stock-info">
                  <div className="trade-stock-name">{stock.symbol}</div>
                  <div className="trade-stock-price">{stock.price.toFixed(2)}€</div>
                </div>

                {/* Type d'ordre */}
                <div className="order-types">
                  <button 
                    className={`order-type-btn ${orderType === 'market' ? 'active' : ''}`}
                    onClick={() => setOrderType('market')}
                  >
                    <DollarSign size={18} />
                    <span>Ordre au marché</span>
                  </button>
                  <button 
                    className={`order-type-btn ${orderType === 'limit' ? 'active' : ''}`}
                    onClick={() => setOrderType('limit')}
                  >
                    <BarChart3 size={18} />
                    <span>Ordre limité</span>
                  </button>
                  <button 
                    className={`order-type-btn recurring ${orderType === 'recurring' ? 'active' : ''}`}
                    onClick={() => setOrderType('recurring')}
                  >
                    <Repeat size={18} />
                    <span>Investissement programmé</span>
                  </button>
                </div>

                {/* Contenu selon le type d'ordre */}
                {orderType !== 'recurring' ? (
                  <>
                    {/* Mode de saisie */}
                    <div className="input-mode-switch">
                      <button 
                        className={`mode-btn ${inputMode === 'shares' ? 'active' : ''}`}
                        onClick={() => setInputMode('shares')}
                      >
                        Nombre d'actions
                      </button>
                      <button 
                        className={`mode-btn ${inputMode === 'amount' ? 'active' : ''}`}
                        onClick={() => setInputMode('amount')}
                      >
                        Montant en €
                      </button>
                    </div>

                    {inputMode === 'shares' ? (
                      <div className="quantity-selector">
                        <button 
                          className="qty-btn"
                          onClick={() => handleQuantityChange(-1)}
                          disabled={quantity <= 1}
                        >
                          <Minus size={20} />
                        </button>
                        <div className="qty-display">
                          <span className="qty-value">{quantity}</span>
                          <span className="qty-label">action{quantity > 1 ? 's' : ''}</span>
                        </div>
                        <button 
                          className="qty-btn"
                          onClick={() => handleQuantityChange(1)}
                        >
                          <Plus size={20} />
                        </button>
                      </div>
                    ) : (
                      <div className="amount-input-section">
                        <div className="amount-input-wrapper">
                          <input 
                            type="number"
                            className="amount-input"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                          />
                          <span className="amount-currency">€</span>
                        </div>
                        <div className="quick-amounts">
                          {quickAmounts.map((amt) => (
                            <button 
                              key={amt}
                              className="quick-amount-btn"
                              onClick={() => setAmount(amt.toString())}
                            >
                              {amt}€
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  /* Investissement programmé */
                  <div className="recurring-section">
                    <div className="recurring-amount">
                      <label>Montant mensuel</label>
                      <div className="amount-input-wrapper">
                        <input 
                          type="number"
                          className="amount-input"
                          placeholder="0.00"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                        <span className="amount-currency">€</span>
                      </div>
                      <div className="quick-amounts">
                        {[50, 100, 200, 500].map((amt) => (
                          <button 
                            key={amt}
                            className="quick-amount-btn"
                            onClick={() => setAmount(amt.toString())}
                          >
                            {amt}€
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="recurring-frequency">
                      <label>Fréquence</label>
                      <div className="frequency-options">
                        <button 
                          className={`freq-btn ${recurringFrequency === 'weekly' ? 'active' : ''}`}
                          onClick={() => setRecurringFrequency('weekly')}
                        >
                          Hebdo
                        </button>
                        <button 
                          className={`freq-btn ${recurringFrequency === 'biweekly' ? 'active' : ''}`}
                          onClick={() => setRecurringFrequency('biweekly')}
                        >
                          Bi-mensuel
                        </button>
                        <button 
                          className={`freq-btn ${recurringFrequency === 'monthly' ? 'active' : ''}`}
                          onClick={() => setRecurringFrequency('monthly')}
                        >
                          Mensuel
                        </button>
                      </div>
                    </div>

                    <div className="recurring-day">
                      <label>Jour du mois</label>
                      <div className="day-selector">
                        <Calendar size={18} />
                        <select 
                          value={recurringDay} 
                          onChange={(e) => setRecurringDay(parseInt(e.target.value))}
                        >
                          {[...Array(28)].map((_, i) => (
                            <option key={i + 1} value={i + 1}>{i + 1}</option>
                          ))}
                        </select>
                        <ChevronRight size={18} />
                      </div>
                    </div>

                    <div className="recurring-info">
                      <Repeat size={16} />
                      <span>
                        {amount ? `${amount}€` : '0€'} seront investis automatiquement 
                        {recurringFrequency === 'weekly' ? ' chaque semaine' : 
                         recurringFrequency === 'biweekly' ? ' toutes les 2 semaines' : 
                         ` le ${recurringDay} de chaque mois`}
                      </span>
                    </div>
                  </div>
                )}

                {/* Résumé */}
                <div className="trade-summary">
                  <div className="summary-row">
                    <span>Prix unitaire</span>
                    <span>{stock.price.toFixed(2)}€</span>
                  </div>
                  {orderType !== 'recurring' && (
                    <div className="summary-row">
                      <span>Quantité</span>
                      <span>{inputMode === 'shares' ? quantity : getSharesFromAmount()} actions</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>{orderType === 'recurring' ? 'Investissement' : 'Total'}</span>
                    <span>{orderType === 'recurring' ? `${amount || '0'}€/mois` : `${getTotalAmount()}€`}</span>
                  </div>
                </div>

                <button 
                  className={`confirm-trade-btn ${tradeType}`}
                  onClick={handleConfirmOrder}
                >
                  {orderType === 'recurring' 
                    ? 'Configurer l\'investissement'
                    : `Confirmer ${tradeType === 'buy' ? 'l\'achat' : 'la vente'}`
                  }
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default StockDetail
