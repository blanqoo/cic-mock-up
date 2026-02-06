import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import StockCard from '../components/StockCard'
import { Search as SearchIcon, TrendingUp, X, Zap, Building2, Heart, Leaf, ShoppingBag, Factory } from 'lucide-react'
import './Search.css'

const Search = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const allStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50, change: 2.30, changePercent: 1.31 },
    { symbol: 'MSFT', name: 'Microsoft Corporation', price: 378.20, change: -1.50, changePercent: -0.39 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.80, change: 3.20, changePercent: 2.29 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 151.40, change: -0.80, changePercent: -0.53 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, change: 5.60, changePercent: 2.30 },
    { symbol: 'META', name: 'Meta Platforms Inc.', price: 325.60, change: 4.20, changePercent: 1.31 },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 485.30, change: -2.10, changePercent: -0.43 },
    { symbol: 'NFLX', name: 'Netflix Inc.', price: 445.20, change: 8.50, changePercent: 1.95 },
  ]

  const trending = [
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, change: 5.60, changePercent: 2.30 },
    { symbol: 'NFLX', name: 'Netflix Inc.', price: 445.20, change: 8.50, changePercent: 1.95 },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 485.30, change: 12.10, changePercent: 2.56 },
  ]

  const categories = [
    { name: 'Technologie', icon: Zap, color: '#45B7D1' },
    { name: 'Finance', icon: Building2, color: '#96CEB4' },
    { name: 'Santé', icon: Heart, color: '#FF6B6B' },
    { name: 'Énergie', icon: Leaf, color: '#4ECDC4' },
    { name: 'Consommation', icon: ShoppingBag, color: '#FFEAA7' },
    { name: 'Industrie', icon: Factory, color: '#DDA0DD' },
  ]

  const filteredStocks = searchQuery
    ? allStocks.filter(
        stock =>
          stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
          stock.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  return (
    <div className="search">
      <Header title="Recherche" />
      
      <div className="search-content">
        {/* Search Bar */}
        <div className={`search-bar-wrapper ${isFocused ? 'focused' : ''}`}>
          <div className="search-bar">
            <SearchIcon size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Rechercher une action, ETF..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="search-input"
            />
            {searchQuery && (
              <button 
                className="clear-btn"
                onClick={() => setSearchQuery('')}
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Search Results */}
        {searchQuery && (
          <div className="search-results">
            <div className="results-header">
              <span className="results-count">
                {filteredStocks.length} résultat{filteredStocks.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="results-list">
              {filteredStocks.length > 0 ? (
                filteredStocks.map((stock, index) => (
                  <div 
                    key={stock.symbol}
                    className="fade-in-up"
                    style={{ animationDelay: `${index * 0.03}s` }}
                  >
                    <StockCard
                      stock={stock}
                      onClick={() => {
                        navigate(`/stock/${stock.symbol}`)
                        setSearchQuery('')
                      }}
                    />
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <SearchIcon size={40} className="no-results-icon" />
                  <p>Aucun résultat trouvé</p>
                  <span>Essayez un autre terme de recherche</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Default Content */}
        {!searchQuery && (
          <>
            {/* Trending */}
            <div className="trending-section">
              <div className="section-title">
                <TrendingUp size={18} className="title-icon" />
                <h3>Tendances</h3>
              </div>
              <div className="trending-list">
                {trending.map((stock, index) => (
                  <div 
                    key={stock.symbol}
                    className="fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <StockCard
                      stock={stock}
                      onClick={() => navigate(`/stock/${stock.symbol}`)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="categories-section">
              <h3>Catégories</h3>
              <div className="categories-grid">
                {categories.map((category, index) => {
                  const IconComponent = category.icon
                  return (
                    <div 
                      key={category.name} 
                      className="category-card touch-scale fade-in-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div 
                        className="category-icon-wrapper"
                        style={{ background: `${category.color}20` }}
                      >
                        <IconComponent size={24} style={{ color: category.color }} />
                      </div>
                      <span className="category-name">{category.name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Search
