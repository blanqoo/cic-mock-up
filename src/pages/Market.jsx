import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import StockCard from '../components/StockCard'
import ChartMini from '../components/ChartMini'
import { Search, TrendingUp, TrendingDown, X, BarChart3, Layers, Star, Briefcase, ArrowRight, Clock, ChevronRight, PieChart, Landmark, Shield } from 'lucide-react'
import './Market.css'

// Mapping des symboles vers les domaines pour les logos via Google Favicon API
const symbolToDomain = {
  AAPL: 'apple.com',
  MSFT: 'microsoft.com',
  GOOGL: 'google.com',
  TSLA: 'tesla.com',
  NVDA: 'nvidia.com',
  AMD: 'amd.com',
  AMZN: 'amazon.com',
  META: 'facebook.com',
  LVMH: 'lvmh.com',
  TTE: 'totalenergies.com',
  AIR: 'airbus.com',
  SAN: 'sanofi.com',
  BNP: 'bnpparibas.com',
}

const getLogoUrl = (symbol) => {
  const domain = symbolToDomain[symbol]
  return domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128` : null
}

const Market = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('portefeuille')
  const [searchQuery, setSearchQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [timeframe, setTimeframe] = useState('1D')

  // Données Portfolio (PEA + Compte-Titres + Assurance Vie)
  const portfolioValue = 80650.50
  const dailyChange = 2150.30
  const dailyChangePercent = 2.74

  // Données PEA
  const pea = {
    name: 'PEA',
    totalValue: 28450.75,
    liquidity: 2340.50,
    change: 1.85,
    isPositive: true
  }

  // Données Compte-Titres
  const compteTitres = {
    name: 'Compte-Titres',
    totalValue: 16779.75,
    liquidity: 1250.00,
    change: -0.42,
    isPositive: false
  }

  // Données Assurance Vie (portefeuille)
  const assuranceViePortfolio = {
    name: 'Assurance Vie',
    totalValue: 35420.00,
    change: 3.25,
    isPositive: true,
    contracts: [
      {
        id: 'securite',
        name: 'CIC Sécurité',
        invested: 10000,
        currentValue: 10280,
        gain: 280,
        gainPercent: 2.80,
        isPositive: true
      },
      {
        id: 'equilibre',
        name: 'CIC Équilibre',
        invested: 15000,
        currentValue: 15810,
        gain: 810,
        gainPercent: 5.40,
        isPositive: true
      },
      {
        id: 'dynamique',
        name: 'CIC Dynamique',
        invested: 8000,
        currentValue: 9330,
        gain: 1330,
        gainPercent: 16.63,
        isPositive: true
      }
    ]
  }


  // Watchlist pour le dashboard
  const dashboardWatchlist = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50, change: 2.30, changePercent: 1.31, trend: 'up' },
    { symbol: 'MSFT', name: 'Microsoft', price: 378.20, change: -1.50, changePercent: -0.39, trend: 'down' },
    { symbol: 'GOOGL', name: 'Alphabet', price: 142.80, change: 3.20, changePercent: 2.29, trend: 'up' },
    { symbol: 'TSLA', name: 'Tesla', price: 248.90, change: 5.60, changePercent: 2.30, trend: 'up' },
  ]

  const recentActivity = [
    { type: 'buy', symbol: 'AAPL', quantity: 10, price: 175.20, time: 'Il y a 2h' },
    { type: 'sell', symbol: 'MSFT', quantity: 5, price: 380.00, time: 'Hier' },
    { type: 'buy', symbol: 'GOOGL', quantity: 15, price: 140.50, time: 'Hier' },
  ]

  // Données de répartition du portefeuille (Actions + ETF S&P500 + Assurance Vie)
  const holdings = [
    // Assurance Vie (1 seul contrat global)
    { symbol: 'AV', name: 'Assurance Vie', value: 35420, change: 0.65, type: 'assurance-vie' },
    // ETF S&P 500
    { symbol: 'SP500', name: 'S&P 500 ETF', value: 12500, change: 0.58, type: 'etf' },
    // Actions
    { symbol: 'AAPL', name: 'Apple', value: 8500, change: 1.31, type: 'action' },
    { symbol: 'MSFT', name: 'Microsoft', value: 6200, change: -0.39, type: 'action' },
    { symbol: 'GOOGL', name: 'Alphabet', value: 4800, change: 2.29, type: 'action' },
    { symbol: 'TSLA', name: 'Tesla', value: 4200, change: 2.30, type: 'action' },
    { symbol: 'NVDA', name: 'NVIDIA', value: 3500, change: -0.43, type: 'action' },
    { symbol: 'LVMH', name: 'LVMH', value: 3000, change: 0.85, type: 'action' },
    { symbol: 'TTE', name: 'Total', value: 2500, change: -1.20, type: 'action' },
    { symbol: 'AMZN', name: 'Amazon', value: 2800, change: 1.85, type: 'action' },
    { symbol: 'META', name: 'Meta', value: 2200, change: 0.92, type: 'action' },
  ]

  const totalHoldingsValue = holdings.reduce((acc, h) => acc + h.value, 0)

  // Algorithme Squarified Treemap
  const calculateTreemap = (data, width, height) => {
    const totalValue = data.reduce((sum, d) => sum + d.value, 0)
    const sortedData = [...data].sort((a, b) => b.value - a.value)
    
    const area = width * height
    const normalizedData = sortedData.map(d => ({
      ...d,
      normalizedValue: (d.value / totalValue) * area
    }))

    const result = []
    let currentRect = { x: 0, y: 0, width, height }

    const worst = (row, w) => {
      if (row.length === 0) return Infinity
      const sum = row.reduce((s, r) => s + r.normalizedValue, 0)
      const rowMax = Math.max(...row.map(r => r.normalizedValue))
      const rowMin = Math.min(...row.map(r => r.normalizedValue))
      const s2 = sum * sum
      const w2 = w * w
      return Math.max((w2 * rowMax) / s2, s2 / (w2 * rowMin))
    }

    const layoutRow = (row, rect, vertical) => {
      const sum = row.reduce((s, r) => s + r.normalizedValue, 0)
      let offset = 0
      
      if (vertical) {
        const rowWidth = sum / rect.height
        row.forEach(item => {
          const itemHeight = item.normalizedValue / rowWidth
          result.push({
            ...item,
            x: rect.x,
            y: rect.y + offset,
            width: rowWidth,
            height: itemHeight
          })
          offset += itemHeight
        })
        return {
          x: rect.x + rowWidth,
          y: rect.y,
          width: rect.width - rowWidth,
          height: rect.height
        }
      } else {
        const rowHeight = sum / rect.width
        row.forEach(item => {
          const itemWidth = item.normalizedValue / rowHeight
          result.push({
            ...item,
            x: rect.x + offset,
            y: rect.y,
            width: itemWidth,
            height: rowHeight
          })
          offset += itemWidth
        })
        return {
          x: rect.x,
          y: rect.y + rowHeight,
          width: rect.width,
          height: rect.height - rowHeight
        }
      }
    }

    const squarify = (children, rect) => {
      if (children.length === 0) return
      if (children.length === 1) {
        result.push({
          ...children[0],
          x: rect.x,
          y: rect.y,
          width: rect.width,
          height: rect.height
        })
        return
      }

      const vertical = rect.width < rect.height
      const w = vertical ? rect.height : rect.width
      let row = []
      let remainingChildren = [...children]

      while (remainingChildren.length > 0) {
        const child = remainingChildren[0]
        const newRow = [...row, child]
        
        if (row.length === 0 || worst(newRow, w) <= worst(row, w)) {
          row = newRow
          remainingChildren = remainingChildren.slice(1)
        } else {
          const newRect = layoutRow(row, rect, vertical)
          squarify(remainingChildren, newRect)
          return
        }
      }
      
      if (row.length > 0) {
        layoutRow(row, rect, vertical)
      }
    }

    squarify(normalizedData, currentRect)
    return result
  }

  const treemapWidth = 100
  const treemapHeight = 100
  const treemapData = calculateTreemap(holdings, treemapWidth, treemapHeight)

  const isPositive = dailyChange >= 0

  // Actions les plus échangées
  const topStocks = [
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, change: 5.60, changePercent: 2.30, volume: '95.3M' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 485.30, change: 12.10, changePercent: 2.56, volume: '68.9M' },
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50, change: 2.30, changePercent: 1.31, volume: '45.2M' },
    { symbol: 'AMD', name: 'AMD Inc.', price: 142.80, change: -3.20, changePercent: -2.19, volume: '42.1M' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 151.40, change: 4.80, changePercent: 3.28, volume: '38.7M' },
    { symbol: 'META', name: 'Meta Platforms Inc.', price: 325.60, change: 4.20, changePercent: 1.31, volume: '32.4M' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', price: 378.20, change: -1.50, changePercent: -0.39, volume: '28.5M' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.80, change: 3.20, changePercent: 2.29, volume: '22.1M' },
  ]

  // Principaux ETF
  const topETFs = [
    { symbol: 'SPY', name: 'SPDR S&P 500 ETF', price: 456.78, change: 2.34, changePercent: 0.52, volume: '85.2M' },
    { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 389.45, change: 4.56, changePercent: 1.18, volume: '52.3M' },
    { symbol: 'VTI', name: 'Vanguard Total Stock', price: 234.56, change: 1.23, changePercent: 0.53, volume: '12.4M' },
    { symbol: 'IWM', name: 'iShares Russell 2000', price: 198.34, change: -1.45, changePercent: -0.73, volume: '28.9M' },
    { symbol: 'EFA', name: 'iShares MSCI EAFE', price: 76.89, change: 0.45, changePercent: 0.59, volume: '18.2M' },
    { symbol: 'VWO', name: 'Vanguard FTSE Emerging', price: 42.34, change: -0.67, changePercent: -1.56, volume: '15.6M' },
    { symbol: 'BND', name: 'Vanguard Total Bond', price: 72.45, change: 0.12, changePercent: 0.17, volume: '8.9M' },
    { symbol: 'GLD', name: 'SPDR Gold Shares', price: 178.90, change: 2.10, changePercent: 1.19, volume: '10.2M' },
  ]

  // Watchlist de l'utilisateur (pour l'onglet)
  const watchlist = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50, change: 2.30, changePercent: 1.31 },
    { symbol: 'MSFT', name: 'Microsoft', price: 378.20, change: -1.50, changePercent: -0.39 },
    { symbol: 'GOOGL', name: 'Alphabet', price: 142.80, change: 3.20, changePercent: 2.29 },
    { symbol: 'TSLA', name: 'Tesla', price: 248.90, change: 5.60, changePercent: 2.30 },
    { symbol: 'NVDA', name: 'NVIDIA', price: 485.30, change: 12.10, changePercent: 2.56 },
  ]

  // PEA - Actions Françaises (CAC 40)
  const peaFrench = [
    { symbol: 'MC', name: 'LVMH', price: 842.30, change: 12.40, changePercent: 1.49, volume: '1.2M' },
    { symbol: 'OR', name: 'L\'Oréal', price: 438.50, change: 5.20, changePercent: 1.20, volume: '856K' },
    { symbol: 'TTE', name: 'TotalEnergies', price: 62.45, change: -0.85, changePercent: -1.34, volume: '4.5M' },
    { symbol: 'SAN', name: 'Sanofi', price: 91.20, change: 1.15, changePercent: 1.28, volume: '2.1M' },
    { symbol: 'AIR', name: 'Airbus', price: 142.80, change: 3.45, changePercent: 2.48, volume: '1.8M' },
    { symbol: 'SU', name: 'Schneider Electric', price: 185.60, change: 2.80, changePercent: 1.53, volume: '1.1M' },
    { symbol: 'AI', name: 'Air Liquide', price: 178.90, change: 0.95, changePercent: 0.53, volume: '980K' },
    { symbol: 'BNP', name: 'BNP Paribas', price: 58.42, change: -0.68, changePercent: -1.15, volume: '3.2M' },
    { symbol: 'KER', name: 'Kering', price: 412.50, change: -8.30, changePercent: -1.97, volume: '620K' },
    { symbol: 'DG', name: 'Vinci', price: 112.35, change: 1.45, changePercent: 1.31, volume: '1.4M' },
  ]

  // PEA - Actions Européennes
  const peaEuropean = [
    { symbol: 'SAP', name: 'SAP SE (Allemagne)', price: 168.40, change: 3.20, changePercent: 1.94, volume: '2.8M' },
    { symbol: 'ASML', name: 'ASML Holding (Pays-Bas)', price: 892.50, change: 18.60, changePercent: 2.13, volume: '1.5M' },
    { symbol: 'SIE', name: 'Siemens (Allemagne)', price: 172.80, change: 2.15, changePercent: 1.26, volume: '1.9M' },
    { symbol: 'NESN', name: 'Nestlé (Suisse)', price: 98.45, change: -0.65, changePercent: -0.66, volume: '3.1M' },
    { symbol: 'NOVO', name: 'Novo Nordisk (Danemark)', price: 782.30, change: 15.40, changePercent: 2.01, volume: '2.2M' },
    { symbol: 'ROG', name: 'Roche (Suisse)', price: 248.60, change: 1.80, changePercent: 0.73, volume: '1.8M' },
    { symbol: 'ABI', name: 'AB InBev (Belgique)', price: 58.92, change: 0.48, changePercent: 0.82, volume: '2.4M' },
    { symbol: 'PHIA', name: 'Philips (Pays-Bas)', price: 21.45, change: -0.32, changePercent: -1.47, volume: '4.2M' },
  ]

  // PEA - ETF éligibles
  const peaETF = [
    { symbol: 'CAC', name: 'Lyxor CAC 40 ETF', price: 72.45, change: 0.85, changePercent: 1.19, volume: '1.8M' },
    { symbol: 'MSE', name: 'Lyxor MSCI Europe ETF', price: 156.30, change: 1.42, changePercent: 0.92, volume: '890K' },
    { symbol: 'EWLD', name: 'Lyxor MSCI World PEA', price: 24.82, change: 0.28, changePercent: 1.14, volume: '2.1M' },
    { symbol: 'SP5', name: 'Lyxor S&P 500 PEA', price: 42.15, change: 0.52, changePercent: 1.25, volume: '1.5M' },
    { symbol: 'PUST', name: 'Amundi MSCI USA PEA', price: 385.20, change: 4.80, changePercent: 1.26, volume: '420K' },
    { symbol: 'PAEEM', name: 'Amundi Emerging Markets PEA', price: 18.65, change: -0.18, changePercent: -0.96, volume: '680K' },
    { symbol: 'PANX', name: 'Amundi Nasdaq-100 PEA', price: 68.90, change: 1.24, changePercent: 1.83, volume: '920K' },
    { symbol: 'ESE', name: 'BNP Easy Stoxx 600', price: 92.40, change: 0.78, changePercent: 0.85, volume: '540K' },
  ]

  // PEA - PME/ETI (petites et moyennes entreprises)
  const peaPME = [
    { symbol: 'ALSTOM', name: 'Alstom', price: 14.28, change: 0.32, changePercent: 2.29, volume: '3.8M' },
    { symbol: 'ATO', name: 'Atos', price: 4.85, change: -0.18, changePercent: -3.58, volume: '5.2M' },
    { symbol: 'VLA', name: 'Valneva', price: 4.12, change: 0.08, changePercent: 1.98, volume: '1.2M' },
    { symbol: 'DBV', name: 'DBV Technologies', price: 2.45, change: 0.12, changePercent: 5.15, volume: '890K' },
    { symbol: 'MLCOI', name: 'Cogelec', price: 8.90, change: 0.15, changePercent: 1.71, volume: '45K' },
    { symbol: 'ALBI', name: 'Biocorp', price: 12.60, change: -0.25, changePercent: -1.95, volume: '28K' },
  ]

  const [peaCategory, setPeaCategory] = useState('french')

  const getPeaData = () => {
    switch(peaCategory) {
      case 'french': return peaFrench
      case 'european': return peaEuropean
      case 'etf': return peaETF
      case 'pme': return peaPME
      default: return peaFrench
    }
  }

  // Assurance Vie CIC
  const assurancesVie = [
    {
      id: 'securite',
      name: 'CIC Assurance Vie Sécurité',
      subtitle: 'Profil Prudent',
      risk: 'low',
      riskLabel: 'Risque faible',
      riskLevel: 1,
      description: 'Idéal pour les épargnants recherchant la sécurité avant tout. Ce contrat privilégie les fonds en euros et les obligations, garantissant votre capital tout en offrant un rendement stable.',
      features: [
        'Capital garanti à 100%',
        'Fonds en euros majoritaire (80%)',
        'Rendement stable et régulier',
        'Disponibilité des fonds sous 72h'
      ],
      allocation: { euros: 80, obligations: 15, actions: 5 },
      performances: {
        '2023': 2.80,
        '2022': 2.10,
        '2021': 1.90,
        '2020': 1.70,
        '2019': 2.20
      },
      avgPerf5Y: 2.14,
      minInvestment: 500,
      managementFees: 0.60,
      color: '#00B894'
    },
    {
      id: 'equilibre',
      name: 'CIC Assurance Vie Équilibre',
      subtitle: 'Profil Équilibré',
      risk: 'medium',
      riskLabel: 'Risque modéré',
      riskLevel: 3,
      description: 'Un équilibre optimal entre sécurité et performance. Ce contrat diversifié combine fonds en euros, obligations et actions pour un rendement attractif avec un risque maîtrisé.',
      features: [
        'Diversification optimale',
        'Mix fonds euros / unités de compte',
        'Rendement attractif',
        'Gestion pilotée disponible'
      ],
      allocation: { euros: 50, obligations: 25, actions: 25 },
      performances: {
        '2023': 5.40,
        '2022': -2.80,
        '2021': 8.20,
        '2020': 3.10,
        '2019': 9.50
      },
      avgPerf5Y: 4.68,
      minInvestment: 1000,
      managementFees: 0.80,
      color: '#FDCB6E'
    },
    {
      id: 'dynamique',
      name: 'CIC Assurance Vie Dynamique',
      subtitle: 'Profil Dynamique',
      risk: 'high',
      riskLabel: 'Risque élevé',
      riskLevel: 5,
      description: 'Pour les investisseurs à la recherche de performance sur le long terme. Ce contrat privilégie les actions et les marchés internationaux pour maximiser le potentiel de gains.',
      features: [
        'Potentiel de rendement élevé',
        'Exposition actions importante',
        'Diversification internationale',
        'Horizon recommandé : 8 ans+'
      ],
      allocation: { euros: 20, obligations: 15, actions: 65 },
      performances: {
        '2023': 12.80,
        '2022': -8.50,
        '2021': 18.40,
        '2020': 5.20,
        '2019': 22.30
      },
      avgPerf5Y: 10.04,
      minInvestment: 2000,
      managementFees: 1.00,
      color: '#E17055'
    }
  ]

  const [selectedAssurance, setSelectedAssurance] = useState(null)

  // Tous les titres pour la recherche
  const allTitles = [...topStocks, ...topETFs, ...peaFrench, ...peaEuropean, ...peaETF, ...peaPME]

  const filteredResults = searchQuery.length > 0
    ? allTitles.filter(item => 
        item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  const getCurrentData = () => {
    switch(activeTab) {
      case 'actions': return topStocks
      case 'etf': return topETFs
      case 'watchlist': return watchlist
      case 'portefeuille': return []
      case 'pea': return []
      case 'assurance-vie': return []
      default: return topStocks
    }
  }

  const tabs = [
    // Ligne 1
    { id: 'portefeuille', label: 'Portefeuille', icon: Briefcase },
    { id: 'actions', label: 'Actions', icon: BarChart3 },
    { id: 'etf', label: 'ETF', icon: Layers },
    // Ligne 2
    { id: 'pea', label: 'PEA', icon: Landmark },
    { id: 'assurance-vie', label: 'Assurance Vie', icon: Shield },
    { id: 'watchlist', label: 'Watchlist', icon: Star },
  ]

  return (
    <div className="market">
      <Header title="Marché" />
      
      <div className="market-content">
        {/* Barre de recherche */}
        <div className={`search-bar-wrapper ${isFocused ? 'focused' : ''}`}>
          <div className="search-bar">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Rechercher une action, ETF..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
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

        {/* Résultats de recherche */}
        {searchQuery.length > 0 && (
          <div className="search-results">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <StockCard
                  key={item.symbol}
                  stock={item}
                  onClick={() => {
                    setSearchQuery('')
                    navigate(`/stock/${item.symbol}`)
                  }}
                />
              ))
            ) : (
              <div className="no-results">
                <p>Aucun résultat pour "{searchQuery}"</p>
              </div>
            )}
          </div>
        )}

        {/* Onglets */}
        {searchQuery.length === 0 && (
          <>
            <div className="market-tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    className={`market-tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Contenu Portefeuille */}
            {activeTab === 'portefeuille' && (
              <div className="portfolio-content">
                {/* Carte Portfolio Unifiée */}
                <div className="portfolio-unified">
                  {/* Total Portefeuille */}
                  <div className="portfolio-total">
                    <div className="portfolio-total-header">
                      <Briefcase size={14} />
                      <span>Portefeuille Total</span>
                    </div>
                    <div className="portfolio-total-value">
                      {portfolioValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                    </div>
                    <div className={`portfolio-total-change ${isPositive ? 'positive' : 'negative'}`}>
                      {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      <span>{isPositive ? '+' : ''}{dailyChange.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€</span>
                      <span>({isPositive ? '+' : ''}{dailyChangePercent.toFixed(2)}%)</span>
                    </div>
                  </div>

                  {/* Séparateur */}
                  <div className="portfolio-separator"></div>

                  {/* PEA */}
                  <div className="account-row" onClick={() => navigate('/account/pea')}>
                    <div className="account-row-left">
                      <span className="account-row-name">PEA</span>
                      <span className={`account-row-change ${pea.isPositive ? 'positive' : 'negative'}`}>
                        {pea.isPositive ? '+' : ''}{pea.change.toFixed(2)}%
                      </span>
                    </div>
                    <div className="account-row-right">
                      <div className="account-row-values">
                        <span className="account-row-total">{pea.totalValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€</span>
                        <span className="account-row-liquidity">Dispo: {pea.liquidity.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€</span>
                      </div>
                      <ChevronRight size={16} className="account-row-chevron" />
                    </div>
                  </div>

                  {/* Compte-Titres */}
                  <div className="account-row" onClick={() => navigate('/account/compte-titres')}>
                    <div className="account-row-left">
                      <span className="account-row-name">Compte-Titres</span>
                      <span className={`account-row-change ${compteTitres.isPositive ? 'positive' : 'negative'}`}>
                        {compteTitres.isPositive ? '+' : ''}{compteTitres.change.toFixed(2)}%
                      </span>
                    </div>
                    <div className="account-row-right">
                      <div className="account-row-values">
                        <span className="account-row-total">{compteTitres.totalValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€</span>
                        <span className="account-row-liquidity">Dispo: {compteTitres.liquidity.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€</span>
                      </div>
                      <ChevronRight size={16} className="account-row-chevron" />
                    </div>
                  </div>

                  {/* Assurance Vie */}
                  <div className="account-row" onClick={() => navigate('/account/assurance-vie')}>
                    <div className="account-row-left">
                      <span className="account-row-name">Assurance Vie</span>
                      <span className={`account-row-change ${assuranceViePortfolio.isPositive ? 'positive' : 'negative'}`}>
                        {assuranceViePortfolio.isPositive ? '+' : ''}{assuranceViePortfolio.change.toFixed(2)}%
                      </span>
                    </div>
                    <div className="account-row-right">
                      <div className="account-row-values">
                        <span className="account-row-total">{assuranceViePortfolio.totalValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€</span>
                        <span className="account-row-liquidity">3 contrats</span>
                      </div>
                      <ChevronRight size={16} className="account-row-chevron" />
                    </div>
                  </div>
                </div>

                {/* Chart Section */}
                <div className="section-card chart-section">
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

                {/* Attribution d'actifs - Treemap */}
                <div className="section-card allocation-section">
                  <div className="section-header-row">
                    <div className="section-title-wrapper">
                      <PieChart size={18} className="section-icon" />
                      <h3>Attribution d'actifs</h3>
                    </div>
                    <button className="see-all-btn" onClick={() => setActiveTab('actions')}>
                      Voir tout <ArrowRight size={16} />
                    </button>
                  </div>
                  <p className="allocation-subtitle">
                    Répartition de ton portefeuille avec les variations quotidiennes
                  </p>
                  
                  <div className="treemap-container">
                    {treemapData.map((item, index) => {
                      const percentage = ((item.value / totalHoldingsValue) * 100).toFixed(1)
                      const isLarge = item.width > 35 && item.height > 35
                      const isMedium = item.width > 22 && item.height > 22
                      const isSmall = !isLarge && !isMedium
                      const isStock = item.type === 'action'
                      const isETF = item.type === 'etf'
                      const isAV = item.type === 'assurance-vie'
                      const logoUrl = isStock ? getLogoUrl(item.symbol) : null
                      
                      const handleClick = () => {
                        if (isStock) navigate(`/stock/${item.symbol}`)
                        else if (isETF) setActiveTab('etf')
                        else if (isAV) navigate('/account/assurance-vie')
                      }
                      
                      const displaySymbol = isAV ? item.name.replace('AV ', '') : item.symbol
                      
                      return (
                        <div 
                          key={item.symbol}
                          className={`treemap-item ${item.change >= 0 ? 'positive' : 'negative'} ${isETF ? 'etf-item' : ''} ${isAV ? 'av-item' : ''}`}
                          onClick={handleClick}
                          style={{ 
                            left: `${item.x}%`,
                            top: `${item.y}%`,
                            width: `${item.width}%`,
                            height: `${item.height}%`,
                            animationDelay: `${index * 0.05}s`
                          }}
                        >
                          {logoUrl && (isLarge || isMedium) && (
                            <img 
                              src={logoUrl} 
                              alt={item.symbol}
                              className={`treemap-logo ${isLarge ? 'large' : 'medium'}`}
                              onError={(e) => e.target.style.display = 'none'}
                            />
                          )}
                          {(isETF || isAV) && (isLarge || isMedium) && (
                            <div className={`treemap-type-badge ${isETF ? 'etf' : 'av'}`}>
                              {isETF ? 'ETF' : 'AV'}
                            </div>
                          )}
                          <div className={`treemap-symbol ${isLarge ? 'large' : isMedium ? 'medium' : 'small'}`}>
                            {displaySymbol}
                          </div>
                          {!isSmall && (
                            <div className={`treemap-change ${isLarge ? 'large' : 'medium'} ${item.change >= 0 ? 'positive' : 'negative'}`}>
                              {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
                            </div>
                          )}
                          {isLarge && (
                            <div className="treemap-percentage large">
                              {percentage}%
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Watchlist */}
                <div className="watchlist-section">
                  <div className="section-header-row">
                    <h3>Ma Watchlist</h3>
                    <button className="see-all-btn" onClick={() => setActiveTab('watchlist')}>
                      Voir tout <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="watchlist">
                    {dashboardWatchlist.map((stock, index) => (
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

                {/* Recent Activity */}
                <div className="section-card activity-section">
                  <div className="section-header-row">
                    <div className="section-title-wrapper">
                      <Clock size={18} className="section-icon" />
                      <h3>Activité récente</h3>
                    </div>
                    <button className="see-all-btn">
                      Historique <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="activity-list">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="activity-item">
                        <div className={`activity-icon ${activity.type}`}>
                          {activity.type === 'buy' ? (
                            <TrendingUp size={18} />
                          ) : (
                            <TrendingDown size={18} />
                          )}
                        </div>
                        <div className="activity-details">
                          <div className="activity-main">
                            <span className="activity-type">
                              {activity.type === 'buy' ? 'Achat' : 'Vente'}
                            </span>
                            <span className="activity-symbol">{activity.symbol}</span>
                          </div>
                          <div className="activity-sub">
                            {activity.quantity} actions @ {activity.price.toFixed(2)}€
                          </div>
                        </div>
                        <div className="activity-time">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Contenu PEA */}
            {activeTab === 'pea' && (
              <div className="pea-content">
                {/* Sous-catégories PEA */}
                <div className="pea-categories">
                  <button 
                    className={`pea-category-btn ${peaCategory === 'french' ? 'active' : ''}`}
                    onClick={() => setPeaCategory('french')}
                  >
                    🇫🇷 France
                  </button>
                  <button 
                    className={`pea-category-btn ${peaCategory === 'european' ? 'active' : ''}`}
                    onClick={() => setPeaCategory('european')}
                  >
                    🇪🇺 Europe
                  </button>
                  <button 
                    className={`pea-category-btn ${peaCategory === 'etf' ? 'active' : ''}`}
                    onClick={() => setPeaCategory('etf')}
                  >
                    📊 ETF PEA
                  </button>
                  <button 
                    className={`pea-category-btn ${peaCategory === 'pme' ? 'active' : ''}`}
                    onClick={() => setPeaCategory('pme')}
                  >
                    🏢 PME/ETI
                  </button>
                </div>

                {/* En-tête de section */}
                <div className="section-header-market">
                  <h3>
                    {peaCategory === 'french' && 'Actions Françaises'}
                    {peaCategory === 'european' && 'Actions Européennes'}
                    {peaCategory === 'etf' && 'ETF éligibles PEA'}
                    {peaCategory === 'pme' && 'PME / ETI'}
                  </h3>
                  <span className="pea-badge">Éligible PEA</span>
                </div>

                {/* Liste des actifs PEA */}
                <div className="stocks-list">
                  {getPeaData().map((stock, index) => (
                    <div 
                      key={stock.symbol}
                      className="fade-in-up"
                      style={{ animationDelay: `${index * 0.03}s` }}
                    >
                      <StockCard
                        stock={stock}
                        onClick={() => navigate(`/stock/${stock.symbol}`)}
                        showVolume={true}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contenu Assurance Vie */}
            {activeTab === 'assurance-vie' && (
              <div className="assurance-vie-content">
                {!selectedAssurance ? (
                  <>
                    {/* Introduction */}
                    <div className="av-intro">
                      <Shield size={32} className="av-intro-icon" />
                      <h2>Assurance Vie CIC</h2>
                      <p>Choisissez le contrat adapté à votre profil d'investisseur</p>
                    </div>

                    {/* Liste des contrats */}
                    <div className="av-contracts">
                      {assurancesVie.map((av, index) => (
                        <div 
                          key={av.id}
                          className={`av-contract-card risk-${av.risk}`}
                          onClick={() => setSelectedAssurance(av)}
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className="av-card-header">
                            <div className="av-card-risk" style={{ background: av.color }}>
                              {av.riskLabel}
                            </div>
                            <div className="av-card-perf">
                              <span className={av.avgPerf5Y >= 0 ? 'positive' : 'negative'}>
                                +{av.avgPerf5Y.toFixed(2)}%
                              </span>
                              <small>/an moy.</small>
                            </div>
                          </div>
                          
                          <h3 className="av-card-title">{av.name}</h3>
                          <p className="av-card-subtitle">{av.subtitle}</p>
                          
                          <div className="av-card-allocation">
                            <div className="av-alloc-bar">
                              <div className="av-alloc-euros" style={{ width: `${av.allocation.euros}%` }}></div>
                              <div className="av-alloc-oblig" style={{ width: `${av.allocation.obligations}%` }}></div>
                              <div className="av-alloc-actions" style={{ width: `${av.allocation.actions}%` }}></div>
                            </div>
                            <div className="av-alloc-legend">
                              <span><i className="dot euros"></i>Euros {av.allocation.euros}%</span>
                              <span><i className="dot oblig"></i>Oblig. {av.allocation.obligations}%</span>
                              <span><i className="dot actions"></i>Actions {av.allocation.actions}%</span>
                            </div>
                          </div>

                          <div className="av-card-footer">
                            <span>À partir de {av.minInvestment.toLocaleString()}€</span>
                            <ChevronRight size={18} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  /* Vue détaillée d'une assurance vie */
                  <div className="av-detail">
                    <button className="av-back-btn" onClick={() => setSelectedAssurance(null)}>
                      <ChevronRight size={20} style={{ transform: 'rotate(180deg)' }} />
                      Retour
                    </button>

                    <div className="av-detail-header" style={{ borderColor: selectedAssurance.color }}>
                      <div className="av-detail-risk" style={{ background: selectedAssurance.color }}>
                        {selectedAssurance.riskLabel}
                      </div>
                      <h2>{selectedAssurance.name}</h2>
                      <p>{selectedAssurance.subtitle}</p>
                    </div>

                    {/* Performance moyenne */}
                    <div className="av-perf-highlight">
                      <div className="av-perf-value">
                        <span className="positive">+{selectedAssurance.avgPerf5Y.toFixed(2)}%</span>
                        <small>Performance moyenne sur 5 ans</small>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="av-section">
                      <h3>Description</h3>
                      <p>{selectedAssurance.description}</p>
                    </div>

                    {/* Caractéristiques */}
                    <div className="av-section">
                      <h3>Caractéristiques</h3>
                      <ul className="av-features">
                        {selectedAssurance.features.map((feature, idx) => (
                          <li key={idx}>
                            <span className="av-check">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Historique des performances */}
                    <div className="av-section">
                      <h3>Historique des performances</h3>
                      <div className="av-perf-history">
                        {Object.entries(selectedAssurance.performances).reverse().map(([year, perf]) => (
                          <div key={year} className="av-perf-year">
                            <span className="av-year">{year}</span>
                            <div className="av-perf-bar-container">
                              <div 
                                className={`av-perf-bar ${perf >= 0 ? 'positive' : 'negative'}`}
                                style={{ width: `${Math.min(Math.abs(perf) * 4, 100)}%` }}
                              ></div>
                            </div>
                            <span className={`av-perf-value ${perf >= 0 ? 'positive' : 'negative'}`}>
                              {perf >= 0 ? '+' : ''}{perf.toFixed(2)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Allocation */}
                    <div className="av-section">
                      <h3>Répartition du portefeuille</h3>
                      <div className="av-allocation-detail">
                        <div className="av-alloc-item">
                          <div className="av-alloc-circle euros">{selectedAssurance.allocation.euros}%</div>
                          <span>Fonds Euros</span>
                        </div>
                        <div className="av-alloc-item">
                          <div className="av-alloc-circle oblig">{selectedAssurance.allocation.obligations}%</div>
                          <span>Obligations</span>
                        </div>
                        <div className="av-alloc-item">
                          <div className="av-alloc-circle actions">{selectedAssurance.allocation.actions}%</div>
                          <span>Actions</span>
                        </div>
                      </div>
                    </div>

                    {/* Informations tarifaires */}
                    <div className="av-section av-pricing">
                      <div className="av-price-item">
                        <span>Versement minimum</span>
                        <strong>{selectedAssurance.minInvestment.toLocaleString()}€</strong>
                      </div>
                      <div className="av-price-item">
                        <span>Frais de gestion</span>
                        <strong>{selectedAssurance.managementFees.toFixed(2)}% / an</strong>
                      </div>
                    </div>

                    {/* Bouton de souscription */}
                    <button className="av-subscribe-btn" style={{ background: `linear-gradient(135deg, ${selectedAssurance.color} 0%, ${selectedAssurance.color}dd 100%)` }}>
                      Souscrire à ce contrat
                    </button>

                    <p className="av-disclaimer">
                      Les performances passées ne préjugent pas des performances futures. 
                      L'investissement sur les unités de compte présente un risque de perte en capital.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Contenu Actions, ETF, Watchlist */}
            {(activeTab === 'actions' || activeTab === 'etf' || activeTab === 'watchlist') && (
              <>
                {/* En-tête de section */}
                <div className="section-header-market">
                  <h3>
                    {activeTab === 'actions' && 'Actions les plus échangées'}
                    {activeTab === 'etf' && 'Principaux ETF'}
                    {activeTab === 'watchlist' && 'Ma Watchlist'}
                  </h3>
                  {activeTab !== 'watchlist' && (
                    <span className="volume-label">Volume 24h</span>
                  )}
                </div>

                {/* Liste des titres */}
                <div className="stocks-list">
                  {getCurrentData().map((stock, index) => (
                    <div 
                      key={stock.symbol}
                      className="fade-in-up"
                      style={{ animationDelay: `${index * 0.03}s` }}
                    >
                      <StockCard
                        stock={stock}
                        onClick={() => navigate(`/stock/${stock.symbol}`)}
                        showVolume={activeTab !== 'watchlist'}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

    </div>
  )
}

export default Market
