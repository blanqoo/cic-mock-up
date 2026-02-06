import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ChartMini from '../components/ChartMini'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { Wallet, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react'
import './Portfolio.css'

const Portfolio = () => {
  const navigate = useNavigate()
  const [timeframe, setTimeframe] = useState('1M')

  const portfolioValue = 45230.50
  const totalInvested = 42000.00
  const totalGain = portfolioValue - totalInvested
  const totalGainPercent = ((totalGain / totalInvested) * 100).toFixed(2)

  const holdings = [
    { symbol: 'AAPL', name: 'Apple Inc.', shares: 25, avgPrice: 175.20, currentPrice: 178.50, value: 4462.50, allocation: 9.86 },
    { symbol: 'MSFT', name: 'Microsoft', shares: 15, avgPrice: 375.00, currentPrice: 378.20, value: 5673.00, allocation: 12.54 },
    { symbol: 'GOOGL', name: 'Alphabet', shares: 30, avgPrice: 140.00, currentPrice: 142.80, value: 4284.00, allocation: 9.47 },
    { symbol: 'TSLA', name: 'Tesla', shares: 20, avgPrice: 240.00, currentPrice: 248.90, value: 4978.00, allocation: 11.00 },
    { symbol: 'NVDA', name: 'NVIDIA', shares: 8, avgPrice: 480.00, currentPrice: 485.30, value: 3882.40, allocation: 8.58 },
  ]

  const pieColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD']
  
  const pieData = holdings.map((h, i) => ({
    name: h.symbol,
    value: h.value,
    color: pieColors[i % pieColors.length]
  }))

  return (
    <div className="portfolio">
      <Header title="Portfolio" />
      
      <div className="portfolio-content">
        {/* Summary Card */}
        <div className="summary-card">
          <div className="summary-header">
            <div className="summary-icon">
              <Wallet size={20} />
            </div>
            <span className="summary-label">Valeur Totale</span>
          </div>
          <div className="summary-value">
            {portfolioValue.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </div>
          <div className="summary-stats">
            <div className="stat-box">
              <span className="stat-label">Investi</span>
              <span className="stat-value">{totalInvested.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</span>
            </div>
            <div className="stat-divider"></div>
            <div className={`stat-box ${totalGain >= 0 ? 'positive' : 'negative'}`}>
              <span className="stat-label">Gain/Perte</span>
              <span className="stat-value gain">
                {totalGain >= 0 ? '+' : ''}{totalGain.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                <span className="stat-percent">({totalGainPercent}%)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="section-card">
          <div className="section-header">
            <h3>Performance</h3>
            <div className="timeframe-selector">
              {['1D', '1W', '1M', '3M', '1Y'].map((tf) => (
                <button
                  key={tf}
                  className={`timeframe-btn ${timeframe === tf ? 'active' : ''}`}
                  onClick={() => setTimeframe(tf)}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <ChartMini timeframe={timeframe} />
        </div>

        {/* Allocation */}
        <div className="section-card allocation-card">
          <h3>Allocation</h3>
          <div className="allocation-content">
            <div className="pie-container">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      background: 'var(--surface-elevated)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      color: 'var(--text-primary)'
                    }}
                    formatter={(value) => `${value.toLocaleString('fr-FR')}€`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="allocation-legend">
              {pieData.map((item, index) => (
                <div key={index} className="legend-item">
                  <div className="legend-color" style={{ background: item.color }}></div>
                  <span className="legend-name">{item.name}</span>
                  <span className="legend-value">{((item.value / portfolioValue) * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Holdings */}
        <div className="holdings-section">
          <div className="section-header-row">
            <h3>Positions ({holdings.length})</h3>
            <button className="see-all-btn">
              Détails <ArrowRight size={16} />
            </button>
          </div>
          <div className="holdings-list">
            {holdings.map((holding, index) => (
              <div 
                key={holding.symbol} 
                className="holding-card touch-scale fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => navigate(`/stock/${holding.symbol}`)}
              >
                <div className="holding-left">
                  <div className="holding-avatar" style={{ background: `linear-gradient(135deg, ${pieColors[index]}40, ${pieColors[index]}20)` }}>
                    <span style={{ color: pieColors[index] }}>{holding.symbol.charAt(0)}</span>
                  </div>
                  <div className="holding-info">
                    <div className="holding-symbol">{holding.symbol}</div>
                    <div className="holding-shares">{holding.shares} actions</div>
                  </div>
                </div>
                <div className="holding-right">
                  <div className="holding-value">
                    {holding.value.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                  </div>
                  <div className={`holding-change ${holding.currentPrice >= holding.avgPrice ? 'positive' : 'negative'}`}>
                    {holding.currentPrice >= holding.avgPrice ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    <span>
                      {holding.currentPrice >= holding.avgPrice ? '+' : ''}
                      {((holding.currentPrice - holding.avgPrice) / holding.avgPrice * 100).toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Portfolio
