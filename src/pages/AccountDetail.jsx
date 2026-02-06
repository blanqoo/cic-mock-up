import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ChartMini from '../components/ChartMini'
import { 
  TrendingUp, TrendingDown, Wallet, Plus, CreditCard, ArrowRightLeft, X, ChevronRight, 
  Smartphone, PieChart as PieChartIcon, Shield, ArrowDownLeft, ArrowUpRight, 
  ShoppingBag, Coffee, Car, Home, Phone, Zap, Send, Download, FileText, Calendar,
  Building2, Percent, BookOpen, Leaf, Sprout
} from 'lucide-react'
import './AccountDetail.css'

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
  OR: 'loreal.com',
}

const getLogoUrl = (symbol) => {
  const domain = symbolToDomain[symbol]
  return domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128` : null
}

// Icônes de catégories pour transactions
const categoryIcons = {
  shopping: ShoppingBag,
  restaurant: Coffee,
  transport: Car,
  housing: Home,
  subscription: Phone,
  income: ArrowDownLeft,
  utilities: Zap,
  transfer: ArrowRightLeft,
}

const AccountDetail = () => {
  const { type } = useParams()
  const navigate = useNavigate()
  const [showFundingModal, setShowFundingModal] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState(null)
  const [timeframe, setTimeframe] = useState('1M')
  const [selectedContract, setSelectedContract] = useState(null)
  const [transactionFilter, setTransactionFilter] = useState('all')

  const isPEA = type === 'pea'
  const isCompteTitres = type === 'compte-titres'
  const isAssuranceVie = type === 'assurance-vie'
  const isCompteCourant = type === 'courant'
  const isLivretA = type === 'livret-a'
  const isLDDS = type === 'ldds'
  const isPEL = type === 'pel'
  const isPretImmo = type === 'pret-immo'
  const isPretAuto = type === 'pret-auto'
  
  const isEpargne = isLivretA || isLDDS || isPEL
  const isCredit = isPretImmo || isPretAuto
  const isInvestment = isPEA || isCompteTitres || isAssuranceVie

  // ========================================
  // DONNÉES COMPTE COURANT
  // ========================================
  const compteCourantData = {
    name: 'Compte Courant',
    iban: 'FR76 3006 6100 0001 2345 6789 012',
    bic: 'CMCIFRPP',
    balance: 3245.80,
    cardLastDigits: '4521',
    cardExpiry: '12/27',
    transactions: [
      { id: 1, type: 'expense', label: 'Carrefour Market', category: 'shopping', amount: -67.85, date: "Aujourd'hui", time: '14:32' },
      { id: 2, type: 'expense', label: 'Starbucks', category: 'restaurant', amount: -5.40, date: "Aujourd'hui", time: '09:15' },
      { id: 3, type: 'income', label: 'Virement - SALAIRE', category: 'income', amount: 2850.00, date: 'Hier', time: '06:00' },
      { id: 4, type: 'expense', label: 'Station Total', category: 'transport', amount: -65.00, date: 'Hier', time: '18:45' },
      { id: 5, type: 'expense', label: 'Loyer Février', category: 'housing', amount: -850.00, date: '01/02', time: '08:00' },
      { id: 6, type: 'expense', label: 'Free Mobile', category: 'subscription', amount: -19.99, date: '01/02', time: '03:00' },
      { id: 7, type: 'expense', label: 'EDF', category: 'utilities', amount: -89.50, date: '01/02', time: '02:00' },
      { id: 8, type: 'expense', label: 'Amazon', category: 'shopping', amount: -34.99, date: '31/01', time: '16:20' },
      { id: 9, type: 'income', label: 'Remboursement Assurance', category: 'income', amount: 125.00, date: '30/01', time: '10:00' },
      { id: 10, type: 'expense', label: 'Uber Eats', category: 'restaurant', amount: -28.90, date: '29/01', time: '20:15' },
      { id: 11, type: 'expense', label: 'Spotify', category: 'subscription', amount: -10.99, date: '28/01', time: '04:00' },
      { id: 12, type: 'transfer', label: 'Virement vers Livret A', category: 'transfer', amount: -500.00, date: '25/01', time: '11:30' },
    ],
    monthlyStats: {
      income: 2975.00,
      expenses: 1672.62,
      balance: 1302.38
    }
  }

  // ========================================
  // DONNÉES ÉPARGNE
  // ========================================
  const epargneData = {
    'livret-a': {
      name: 'Livret A',
      fullName: 'Livret A - Épargne réglementée',
      balance: 22950.00,
      rate: 3.00,
      ceiling: 22950,
      ceilingMax: 22950,
      interestYTD: 344.25,
      lastDeposit: '15/01/2024',
      icon: BookOpen
    },
    'ldds': {
      name: 'LDDS',
      fullName: 'Livret Développement Durable et Solidaire',
      balance: 12000.00,
      rate: 3.00,
      ceiling: 12000,
      ceilingMax: 12000,
      interestYTD: 180.00,
      lastDeposit: '10/12/2023',
      icon: Leaf
    },
    'pel': {
      name: 'PEL',
      fullName: "Plan d'Épargne Logement",
      balance: 35420.00,
      rate: 2.25,
      ceiling: 35420,
      ceilingMax: 61200,
      interestYTD: 398.47,
      lastDeposit: '05/02/2024',
      openDate: '15/03/2020',
      icon: Building2
    }
  }

  // ========================================
  // DONNÉES CRÉDITS
  // ========================================
  const creditData = {
    'pret-immo': {
      name: 'Prêt Immobilier',
      fullName: 'Prêt Immobilier à Taux Fixe',
      icon: Building2,
      totalAmount: 180000,
      remainingAmount: 145230.50,
      monthlyPayment: 892.50,
      nextPayment: '05/02/2024',
      rate: 1.85,
      startDate: '01/06/2018',
      endDate: '01/06/2038',
      duration: 240, // mois
      remainingMonths: 170,
      insurance: 45.00,
      loanType: 'Taux fixe',
      property: '45 rue de la Paix, 75002 Paris',
      payments: [
        { date: '05/01/2024', capital: 640.20, interest: 207.30, insurance: 45.00, total: 892.50 },
        { date: '05/12/2023', capital: 639.10, interest: 208.40, insurance: 45.00, total: 892.50 },
        { date: '05/11/2023', capital: 638.00, interest: 209.50, insurance: 45.00, total: 892.50 },
      ]
    },
    'pret-auto': {
      name: 'Prêt Auto',
      fullName: 'Prêt Automobile Personnel',
      icon: Car,
      totalAmount: 15000,
      remainingAmount: 8450.00,
      monthlyPayment: 285.00,
      nextPayment: '10/02/2024',
      rate: 3.90,
      startDate: '10/03/2022',
      endDate: '10/03/2026',
      duration: 48,
      remainingMonths: 26,
      insurance: 15.00,
      loanType: 'Taux fixe',
      vehicle: 'Peugeot 3008 GT - 2022',
      payments: [
        { date: '10/01/2024', capital: 242.50, interest: 27.50, insurance: 15.00, total: 285.00 },
        { date: '10/12/2023', capital: 241.75, interest: 28.25, insurance: 15.00, total: 285.00 },
        { date: '10/11/2023', capital: 241.00, interest: 29.00, insurance: 15.00, total: 285.00 },
      ]
    }
  }

  // Données Assurance Vie
  const assuranceVieData = {
    name: 'Assurance Vie',
    fullName: 'Contrats d\'Assurance Vie CIC',
    totalValue: 35420.00,
    totalInvested: 33000,
    change: 3.25,
    isPositive: true,
    contracts: [
      {
        id: 'securite',
        name: 'CIC Sécurité',
        subtitle: 'Profil Prudent',
        risk: 'low',
        riskLabel: 'Risque faible',
        color: '#00B894',
        invested: 10000,
        currentValue: 10280,
        gain: 280,
        gainPercent: 2.80,
        isPositive: true,
        allocation: { euros: 80, obligations: 15, actions: 5 },
        performances: {
          '2024': 2.80,
          '2023': 2.50,
          '2022': 2.10,
          '2021': 1.90,
          '2020': 1.70
        }
      },
      {
        id: 'equilibre',
        name: 'CIC Équilibre',
        subtitle: 'Profil Équilibré',
        risk: 'medium',
        riskLabel: 'Risque modéré',
        color: '#FDCB6E',
        invested: 15000,
        currentValue: 15810,
        gain: 810,
        gainPercent: 5.40,
        isPositive: true,
        allocation: { euros: 50, obligations: 25, actions: 25 },
        performances: {
          '2024': 5.40,
          '2023': 4.80,
          '2022': -2.80,
          '2021': 8.20,
          '2020': 3.10
        }
      },
      {
        id: 'dynamique',
        name: 'CIC Dynamique',
        subtitle: 'Profil Dynamique',
        risk: 'high',
        riskLabel: 'Risque élevé',
        color: '#E17055',
        invested: 8000,
        currentValue: 9330,
        gain: 1330,
        gainPercent: 16.63,
        isPositive: true,
        allocation: { euros: 20, obligations: 15, actions: 65 },
        performances: {
          '2024': 16.63,
          '2023': 12.80,
          '2022': -8.50,
          '2021': 18.40,
          '2020': 5.20
        }
      }
    ]
  }

  // Données selon le type de compte (investissement)
  const accountData = isPEA ? {
    name: 'PEA',
    fullName: 'Plan d\'Épargne en Actions',
    totalValue: 28450.75,
    liquidity: 2340.50,
    invested: 24000.00,
    change: 1.85,
    isPositive: true,
    holdings: [
      { symbol: 'LVMH', name: 'LVMH Moët Hennessy', value: 8500, shares: 12, color: '#006B6B' },
      { symbol: 'TTE', name: 'TotalEnergies', value: 5200, shares: 85, color: '#008B8B' },
      { symbol: 'AIR', name: 'Airbus', value: 4800, shares: 35, color: '#00A5A5' },
      { symbol: 'SAN', name: 'Sanofi', value: 3600, shares: 40, color: '#00BFBF' },
      { symbol: 'BNP', name: 'BNP Paribas', value: 3010.25, shares: 55, color: '#00D9D9' },
      { symbol: 'Liquidités', name: 'Espèces disponibles', value: 2340.50, shares: 0, color: '#E0E0E0' },
    ]
  } : {
    name: 'Compte-Titres',
    fullName: 'Compte-Titres Ordinaire',
    totalValue: 16779.75,
    liquidity: 1250.00,
    invested: 14500.00,
    change: -0.42,
    isPositive: false,
    holdings: [
      { symbol: 'AAPL', name: 'Apple Inc.', value: 4500, shares: 25, color: '#006B6B' },
      { symbol: 'MSFT', name: 'Microsoft', value: 3800, shares: 10, color: '#008B8B' },
      { symbol: 'GOOGL', name: 'Alphabet', value: 2850, shares: 20, color: '#00A5A5' },
      { symbol: 'AMZN', name: 'Amazon', value: 2200, shares: 15, color: '#00BFBF' },
      { symbol: 'TSLA', name: 'Tesla', value: 2179.75, shares: 9, color: '#00D9D9' },
      { symbol: 'Liquidités', name: 'Espèces disponibles', value: 1250.00, shares: 0, color: '#E0E0E0' },
    ]
  }

  const totalGain = accountData.totalValue - accountData.invested
  const totalGainPercent = ((totalGain / accountData.invested) * 100).toFixed(2)
  const totalHoldingsValue = accountData.holdings.reduce((acc, h) => acc + h.value, 0)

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

  // Holdings sans liquidités pour le treemap
  const holdingsForTreemap = accountData.holdings
    .filter(h => h.symbol !== 'Liquidités')
    .map(h => ({ ...h, change: (Math.random() * 4 - 1).toFixed(2) }))
  
  const treemapWidth = 100
  const treemapHeight = 100
  const treemapData = calculateTreemap(holdingsForTreemap, treemapWidth, treemapHeight)

  const fundingMethods = [
    {
      id: 'cic-app',
      icon: Smartphone,
      title: 'Depuis l\'app CIC',
      description: 'Transfert instantané depuis votre compte CIC',
      badge: 'Instantané',
      badgeType: 'instant'
    },
    {
      id: 'transfer',
      icon: ArrowRightLeft,
      title: 'Virement bancaire',
      description: 'Depuis un compte externe (1-2 jours)',
      badge: '1-2 jours',
      badgeType: 'standard'
    },
    {
      id: 'card',
      icon: CreditCard,
      title: 'Carte bancaire',
      description: 'Visa, Mastercard (frais 1.5%)',
      badge: 'Frais 1.5%',
      badgeType: 'fee'
    }
  ]

  const handleMethodSelect = (method) => {
    setSelectedMethod(method)
  }

  const handleConfirm = () => {
    setShowFundingModal(false)
    setSelectedMethod(null)
  }

  // Filtrer les transactions
  const filteredTransactions = transactionFilter === 'all' 
    ? compteCourantData.transactions 
    : compteCourantData.transactions.filter(tx => tx.type === transactionFilter)

  // ========================================
  // RENDU COMPTE COURANT
  // ========================================
  if (isCompteCourant) {
    return (
      <div className="account-detail">
        <Header title="Compte Courant" showBack={true} onBack={() => navigate(-1)} />

        <div className="account-detail-content">
          {/* Carte principale */}
          <div className="checking-main-card">
            <div className="checking-card-top">
              <div className="checking-bank-logo">CIC</div>
              <div className="checking-card-chip">
                <CreditCard size={18} />
              </div>
            </div>
            <div className="checking-balance">
              {compteCourantData.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
            </div>
            <div className="checking-card-bottom">
              <div className="checking-iban">
                <span className="checking-label">IBAN</span>
                <span className="checking-value">{compteCourantData.iban}</span>
              </div>
              <div className="checking-card-info">
                <span>•••• {compteCourantData.cardLastDigits}</span>
                <span>{compteCourantData.cardExpiry}</span>
              </div>
            </div>
          </div>

          {/* Actions rapides */}
          <div className="checking-quick-actions">
            <button className="checking-action">
              <Send size={20} />
              <span>Virement</span>
            </button>
            <button className="checking-action">
              <Download size={20} />
              <span>RIB</span>
            </button>
            <button className="checking-action">
              <FileText size={20} />
              <span>Relevés</span>
            </button>
            <button className="checking-action">
              <CreditCard size={20} />
              <span>Carte</span>
            </button>
          </div>

          {/* Statistiques mensuelles */}
          <div className="section-card monthly-stats">
            <h3>Statistiques du mois</h3>
            <div className="stats-grid">
              <div className="stat-item income">
                <ArrowDownLeft size={18} />
                <div>
                  <span className="stat-label">Entrées</span>
                  <span className="stat-value">+{compteCourantData.monthlyStats.income.toLocaleString('fr-FR')}€</span>
                </div>
              </div>
              <div className="stat-item expense">
                <ArrowUpRight size={18} />
                <div>
                  <span className="stat-label">Sorties</span>
                  <span className="stat-value">-{compteCourantData.monthlyStats.expenses.toLocaleString('fr-FR')}€</span>
                </div>
              </div>
            </div>
            <div className="stat-balance">
              <span>Solde du mois</span>
              <span className={compteCourantData.monthlyStats.balance >= 0 ? 'positive' : 'negative'}>
                {compteCourantData.monthlyStats.balance >= 0 ? '+' : ''}{compteCourantData.monthlyStats.balance.toLocaleString('fr-FR')}€
              </span>
            </div>
          </div>

          {/* Filtres transactions */}
          <div className="transactions-section">
            <div className="transactions-header">
              <h3>Opérations</h3>
              <div className="transaction-filters">
                <button 
                  className={`filter-btn ${transactionFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setTransactionFilter('all')}
                >
                  Tout
                </button>
                <button 
                  className={`filter-btn ${transactionFilter === 'income' ? 'active' : ''}`}
                  onClick={() => setTransactionFilter('income')}
                >
                  Entrées
                </button>
                <button 
                  className={`filter-btn ${transactionFilter === 'expense' ? 'active' : ''}`}
                  onClick={() => setTransactionFilter('expense')}
                >
                  Sorties
                </button>
              </div>
            </div>

            <div className="transactions-list-full">
              {filteredTransactions.map((tx) => {
                const IconComponent = categoryIcons[tx.category] || ShoppingBag
                return (
                  <div key={tx.id} className="transaction-item-full">
                    <div className={`transaction-icon-full ${tx.type}`}>
                      <IconComponent size={20} />
                    </div>
                    <div className="transaction-info-full">
                      <span className="transaction-label-full">{tx.label}</span>
                      <span className="transaction-date-full">{tx.date} • {tx.time}</span>
                    </div>
                    <span className={`transaction-amount-full ${tx.type}`}>
                      {tx.amount >= 0 ? '+' : ''}{tx.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ========================================
  // RENDU ÉPARGNE (Livret A, LDDS, PEL)
  // ========================================
  if (isEpargne) {
    const data = epargneData[type]
    const progressPercent = (data.ceiling / data.ceilingMax) * 100

    return (
      <div className="account-detail">
        <Header title={data.name} showBack={true} onBack={() => navigate(-1)} />

        <div className="account-detail-content">
          {/* Header */}
          <div className="account-detail-header">
            <div className="account-detail-icon savings-icon">
              <data.icon size={28} />
            </div>
            <div className="account-detail-info">
              <h1>{data.name}</h1>
              <p>{data.fullName}</p>
            </div>
          </div>

          {/* Valeurs principales */}
          <div className="account-values-card">
            <div className="value-row main">
              <span className="value-label">Solde actuel</span>
              <span className="value-amount large">
                {data.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
              </span>
            </div>
            
            <div className="savings-rate-badge">
              <Percent size={14} />
              <span>{data.rate.toFixed(2)}% / an</span>
            </div>

            <div className="values-separator"></div>

            <div className="value-row">
              <span className="value-label">Intérêts {new Date().getFullYear()}</span>
              <span className="value-amount positive">
                +{data.interestYTD.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
              </span>
            </div>

            <div className="value-row">
              <span className="value-label">Dernier versement</span>
              <span className="value-amount">{data.lastDeposit}</span>
            </div>

            {data.openDate && (
              <div className="value-row">
                <span className="value-label">Date d'ouverture</span>
                <span className="value-amount">{data.openDate}</span>
              </div>
            )}
          </div>

          {/* Plafond */}
          <div className="section-card ceiling-section">
            <h3>Plafond de versement</h3>
            <div className="ceiling-progress">
              <div className="ceiling-bar">
                <div 
                  className="ceiling-fill"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <div className="ceiling-labels">
                <span>{data.ceiling.toLocaleString('fr-FR')}€</span>
                <span>{data.ceilingMax.toLocaleString('fr-FR')}€</span>
              </div>
            </div>
            {progressPercent >= 100 ? (
              <p className="ceiling-info warning">Plafond atteint - Seuls les intérêts peuvent encore augmenter le solde</p>
            ) : (
              <p className="ceiling-info">Vous pouvez encore verser {(data.ceilingMax - data.ceiling).toLocaleString('fr-FR')}€</p>
            )}
          </div>

          {/* Evolution */}
          <div className="section-card chart-section">
            <div className="section-header">
              <h3>Évolution</h3>
              <div className="timeframe-selector">
                {['6M', '1Y', '3Y', '5Y'].map((tf) => (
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

          {/* Actions */}
          <div className="savings-actions">
            <button className="savings-action-btn primary">
              <Plus size={20} />
              <span>Effectuer un versement</span>
            </button>
            <button className="savings-action-btn secondary">
              <ArrowRightLeft size={20} />
              <span>Retirer des fonds</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ========================================
  // RENDU CRÉDIT
  // ========================================
  if (isCredit) {
    const data = creditData[type]
    const paidAmount = data.totalAmount - data.remainingAmount
    const progressPercent = (paidAmount / data.totalAmount) * 100

    return (
      <div className="account-detail">
        <Header title={data.name} showBack={true} onBack={() => navigate(-1)} />

        <div className="account-detail-content">
          {/* Header */}
          <div className="account-detail-header">
            <div className="account-detail-icon credit-icon">
              <data.icon size={28} />
            </div>
            <div className="account-detail-info">
              <h1>{data.name}</h1>
              <p>{data.fullName}</p>
            </div>
          </div>

          {/* Résumé du prêt */}
          <div className="credit-summary-card">
            <div className="credit-amounts">
              <div className="credit-amount-item">
                <span className="credit-amount-label">Restant dû</span>
                <span className="credit-amount-value remaining">
                  {data.remainingAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
              <div className="credit-amount-item">
                <span className="credit-amount-label">Montant initial</span>
                <span className="credit-amount-value">{data.totalAmount.toLocaleString('fr-FR')}€</span>
              </div>
            </div>

            <div className="credit-progress-full">
              <div className="credit-progress-bar-full">
                <div 
                  className="credit-progress-fill-full"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <div className="credit-progress-labels">
                <span>Remboursé : {paidAmount.toLocaleString('fr-FR')}€</span>
                <span>{progressPercent.toFixed(1)}%</span>
              </div>
            </div>

            <div className="credit-rate-info">
              <span>Taux : {data.rate}% - {data.loanType}</span>
            </div>
          </div>

          {/* Prochaine échéance */}
          <div className="section-card next-payment-section">
            <div className="next-payment-header">
              <Calendar size={20} />
              <h3>Prochaine échéance</h3>
            </div>
            <div className="next-payment-content">
              <div className="next-payment-date">{data.nextPayment}</div>
              <div className="next-payment-amount">{data.monthlyPayment.toLocaleString('fr-FR')}€</div>
            </div>
            <div className="next-payment-details">
              <span>Capital + Intérêts + Assurance ({data.insurance.toLocaleString('fr-FR')}€)</span>
            </div>
          </div>

          {/* Informations */}
          <div className="section-card credit-info-section">
            <h3>Informations du prêt</h3>
            <div className="credit-info-grid">
              <div className="credit-info-item">
                <span className="credit-info-label">Date de début</span>
                <span className="credit-info-value">{data.startDate}</span>
              </div>
              <div className="credit-info-item">
                <span className="credit-info-label">Date de fin</span>
                <span className="credit-info-value">{data.endDate}</span>
              </div>
              <div className="credit-info-item">
                <span className="credit-info-label">Durée</span>
                <span className="credit-info-value">{data.duration} mois</span>
              </div>
              <div className="credit-info-item">
                <span className="credit-info-label">Mois restants</span>
                <span className="credit-info-value">{data.remainingMonths} mois</span>
              </div>
              {data.property && (
                <div className="credit-info-item full-width">
                  <span className="credit-info-label">Bien financé</span>
                  <span className="credit-info-value">{data.property}</span>
                </div>
              )}
              {data.vehicle && (
                <div className="credit-info-item full-width">
                  <span className="credit-info-label">Véhicule</span>
                  <span className="credit-info-value">{data.vehicle}</span>
                </div>
              )}
            </div>
          </div>

          {/* Historique des échéances */}
          <div className="section-card payments-history">
            <h3>Dernières échéances</h3>
            <div className="payments-list">
              {data.payments.map((payment, idx) => (
                <div key={idx} className="payment-item">
                  <div className="payment-date">{payment.date}</div>
                  <div className="payment-breakdown">
                    <span>Capital: {payment.capital.toLocaleString('fr-FR')}€</span>
                    <span>Intérêts: {payment.interest.toLocaleString('fr-FR')}€</span>
                    <span>Assurance: {payment.insurance.toLocaleString('fr-FR')}€</span>
                  </div>
                  <div className="payment-total">{payment.total.toLocaleString('fr-FR')}€</div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="credit-actions">
            <button className="credit-action-btn">
              <FileText size={18} />
              <span>Tableau d'amortissement</span>
            </button>
            <button className="credit-action-btn">
              <Phone size={18} />
              <span>Contacter un conseiller</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Rendu pour Assurance Vie
  if (isAssuranceVie) {
    const totalGainAV = assuranceVieData.totalValue - assuranceVieData.totalInvested
    const totalGainPercentAV = ((totalGainAV / assuranceVieData.totalInvested) * 100).toFixed(2)

    return (
      <div className="account-detail">
        <Header title={selectedContract ? selectedContract.name : assuranceVieData.name} showBack={true} onBack={() => selectedContract ? setSelectedContract(null) : navigate(-1)} />

        {!selectedContract ? (
          /* Vue liste des contrats */
          <div className="account-detail-content">
            {/* Header du compte */}
            <div className="account-detail-header">
              <div className="account-detail-icon av-icon">
                <Shield size={24} />
              </div>
              <div className="account-detail-info">
                <h1>{assuranceVieData.name}</h1>
                <p>{assuranceVieData.fullName}</p>
              </div>
            </div>

            {/* Valeurs principales */}
            <div className="account-values-card">
              <div className="value-row main">
                <span className="value-label">Valorisation totale</span>
                <span className="value-amount large">
                  {assuranceVieData.totalValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
              <div className="value-row">
                <span className="value-label">Nombre de contrats</span>
                <span className="value-amount">{assuranceVieData.contracts.length} contrats actifs</span>
              </div>
              <div className="values-separator"></div>
              <div className="value-row">
                <span className="value-label">Total versé</span>
                <span className="value-amount">
                  {assuranceVieData.totalInvested.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
              <div className="value-row">
                <span className="value-label">Plus-value globale</span>
                <span className={`value-amount ${totalGainAV >= 0 ? 'positive' : 'negative'}`}>
                  {totalGainAV >= 0 ? '+' : ''}{totalGainAV.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€ ({totalGainPercentAV}%)
                </span>
              </div>
            </div>

            {/* Liste des contrats */}
            <div className="section-card av-contracts-section">
              <h3>Mes contrats</h3>
              <div className="av-contracts-list">
                {assuranceVieData.contracts.map((contract) => (
                  <div 
                    key={contract.id} 
                    className="av-contract-row"
                    onClick={() => setSelectedContract(contract)}
                  >
                    <div className="av-contract-left">
                      <div className="av-contract-indicator" style={{ background: contract.color }}></div>
                      <div className="av-contract-info">
                        <span className="av-contract-name">{contract.name}</span>
                        <span className="av-contract-subtitle">{contract.subtitle}</span>
                      </div>
                    </div>
                    <div className="av-contract-right">
                      <div className="av-contract-values">
                        <span className="av-contract-value">
                          {contract.currentValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                        </span>
                        <span className={`av-contract-gain ${contract.isPositive ? 'positive' : 'negative'}`}>
                          {contract.isPositive ? '+' : ''}{contract.gainPercent.toFixed(2)}%
                        </span>
                      </div>
                      <ChevronRight size={18} className="av-contract-chevron" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Graphique global */}
            <div className="section-card chart-section">
              <div className="section-header">
                <h3>Évolution globale</h3>
                <div className="timeframe-selector">
                  {['1M', '3M', '1Y', '3Y', '5Y'].map((tf) => (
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
          </div>
        ) : (
          /* Vue détail d'un contrat */
          <div className="account-detail-content">
            {/* Header du contrat */}
            <div className="av-detail-card" style={{ borderLeftColor: selectedContract.color }}>
              <div className="av-detail-badge" style={{ background: selectedContract.color }}>
                {selectedContract.riskLabel}
              </div>
              <h2>{selectedContract.name}</h2>
              <p>{selectedContract.subtitle}</p>
            </div>

            {/* Valeurs du contrat */}
            <div className="account-values-card">
              <div className="value-row main">
                <span className="value-label">Valeur actuelle</span>
                <span className="value-amount large">
                  {selectedContract.currentValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
              <div className="values-separator"></div>
              <div className="value-row">
                <span className="value-label">Capital versé</span>
                <span className="value-amount">
                  {selectedContract.invested.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
              <div className="value-row">
                <span className="value-label">Plus-value</span>
                <span className={`value-amount ${selectedContract.isPositive ? 'positive' : 'negative'}`}>
                  {selectedContract.isPositive ? '+' : ''}{selectedContract.gain.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€ ({selectedContract.gainPercent.toFixed(2)}%)
                </span>
              </div>

              <button className="add-funds-btn" onClick={() => setShowFundingModal(true)}>
                <Plus size={20} />
                <span>Effectuer un versement</span>
              </button>
            </div>

            {/* Graphique d'évolution */}
            <div className="section-card chart-section">
              <div className="section-header">
                <h3>Évolution du contrat</h3>
                <div className="timeframe-selector">
                  {['1M', '3M', '1Y', '3Y', '5Y'].map((tf) => (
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

            {/* Historique des performances */}
            <div className="section-card">
              <h3>Historique des performances</h3>
              <div className="av-perf-history">
                {Object.entries(selectedContract.performances).map(([year, perf]) => (
                  <div key={year} className="av-perf-row">
                    <span className="av-perf-year">{year}</span>
                    <div className="av-perf-bar-wrapper">
                      <div 
                        className={`av-perf-bar ${perf >= 0 ? 'positive' : 'negative'}`}
                        style={{ width: `${Math.min(Math.abs(perf) * 5, 100)}%` }}
                      ></div>
                    </div>
                    <span className={`av-perf-value ${perf >= 0 ? 'positive' : 'negative'}`}>
                      {perf >= 0 ? '+' : ''}{perf.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Répartition */}
            <div className="section-card">
              <h3>Répartition du contrat</h3>
              <div className="av-allocation-visual">
                <div className="av-alloc-bar-full">
                  <div className="av-alloc-segment euros" style={{ width: `${selectedContract.allocation.euros}%` }}></div>
                  <div className="av-alloc-segment oblig" style={{ width: `${selectedContract.allocation.obligations}%` }}></div>
                  <div className="av-alloc-segment actions" style={{ width: `${selectedContract.allocation.actions}%` }}></div>
                </div>
                <div className="av-alloc-details">
                  <div className="av-alloc-detail-item">
                    <span className="av-alloc-dot euros"></span>
                    <span className="av-alloc-label">Fonds Euros</span>
                    <span className="av-alloc-percent">{selectedContract.allocation.euros}%</span>
                  </div>
                  <div className="av-alloc-detail-item">
                    <span className="av-alloc-dot oblig"></span>
                    <span className="av-alloc-label">Obligations</span>
                    <span className="av-alloc-percent">{selectedContract.allocation.obligations}%</span>
                  </div>
                  <div className="av-alloc-detail-item">
                    <span className="av-alloc-dot actions"></span>
                    <span className="av-alloc-label">Actions</span>
                    <span className="av-alloc-percent">{selectedContract.allocation.actions}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal Versement */}
        {showFundingModal && (
          <div className="funding-modal-overlay" onClick={() => setShowFundingModal(false)}>
            <div className="funding-modal" onClick={(e) => e.stopPropagation()}>
              <div className="funding-modal-header">
                <h2>Effectuer un versement</h2>
                <button className="modal-close-btn" onClick={() => setShowFundingModal(false)}>
                  <X size={20} />
                </button>
              </div>
              
              <p className="funding-modal-subtitle">
                Versement sur {selectedContract?.name || 'votre contrat'}
              </p>

              <div className="funding-methods">
                {fundingMethods.map((method) => (
                  <div 
                    key={method.id}
                    className={`funding-method ${selectedMethod?.id === method.id ? 'selected' : ''}`}
                    onClick={() => handleMethodSelect(method)}
                  >
                    <div className="method-icon-wrapper">
                      <method.icon size={24} />
                    </div>
                    <div className="method-info">
                      <div className="method-title-row">
                        <span className="method-title">{method.title}</span>
                        <span className={`method-badge ${method.badgeType}`}>{method.badge}</span>
                      </div>
                      <span className="method-description">{method.description}</span>
                    </div>
                    <ChevronRight size={16} className="method-chevron" />
                  </div>
                ))}
              </div>

              {selectedMethod && (
                <div className="funding-amount-section">
                  <label className="amount-label">Montant à verser</label>
                  <div className="amount-input-wrapper">
                    <input 
                      type="number" 
                      className="amount-input" 
                      placeholder="0.00"
                      min="10"
                      step="0.01"
                    />
                    <span className="amount-currency">€</span>
                  </div>
                  <div className="quick-amounts">
                    <button className="quick-amount-btn">100€</button>
                    <button className="quick-amount-btn">500€</button>
                    <button className="quick-amount-btn">1000€</button>
                    <button className="quick-amount-btn">5000€</button>
                  </div>
                </div>
              )}

              <button 
                className={`confirm-funding-btn ${selectedMethod ? 'active' : ''}`}
                disabled={!selectedMethod}
                onClick={handleConfirm}
              >
                {selectedMethod ? `Continuer avec ${selectedMethod.title}` : 'Sélectionnez une méthode'}
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ========================================
  // RENDU PAR DÉFAUT (PEA / Compte-Titres)
  // ========================================
  return (
    <div className="account-detail">
      <Header title={accountData.name} showBack={true} onBack={() => navigate(-1)} />

      <div className="account-detail-content">
        {/* Header du compte */}
        <div className="account-detail-header">
          <div className="account-detail-icon">
            <Wallet size={24} />
          </div>
          <div className="account-detail-info">
            <h1>{accountData.name}</h1>
            <p>{accountData.fullName}</p>
          </div>
        </div>

        {/* Valeurs principales */}
        <div className="account-values-card">
          <div className="value-row main">
            <span className="value-label">Valeur totale</span>
            <span className="value-amount large">
              {accountData.totalValue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
            </span>
          </div>
          <div className="value-row">
            <span className="value-label">Liquidités disponibles</span>
            <span className="value-amount liquidity">
              {accountData.liquidity.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
            </span>
          </div>
          <div className="values-separator"></div>
          <div className="value-row">
            <span className="value-label">Total investi</span>
            <span className="value-amount">
              {accountData.invested.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
            </span>
          </div>
          <div className="value-row">
            <span className="value-label">Plus/Moins-value</span>
            <span className={`value-amount ${totalGain >= 0 ? 'positive' : 'negative'}`}>
              {totalGain >= 0 ? '+' : ''}{totalGain.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€ ({totalGainPercent}%)
            </span>
          </div>

          {/* Bouton Ajouter des fonds */}
          <button className="add-funds-btn" onClick={() => setShowFundingModal(true)}>
            <Plus size={20} />
            <span>Ajouter des fonds</span>
          </button>
        </div>

        {/* Graphique d'évolution */}
        <div className="section-card chart-section">
          <div className="section-header">
            <h3>Évolution</h3>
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
              <PieChartIcon size={18} className="section-icon" />
              <h3>Attribution d'actifs</h3>
            </div>
          </div>
          <p className="allocation-subtitle">
            Répartition de votre {accountData.name}
          </p>
          
          <div className="treemap-container">
            {treemapData.map((item, index) => {
              const percentage = ((item.value / totalHoldingsValue) * 100).toFixed(1)
              const isLarge = item.width > 30 && item.height > 30
              const isMedium = item.width > 20 && item.height > 20
              const logoUrl = getLogoUrl(item.symbol)
              const change = parseFloat(item.change)
              return (
                <div 
                  key={item.symbol}
                  className={`treemap-item ${change >= 0 ? 'positive' : 'negative'}`}
                  onClick={() => navigate(`/stock/${item.symbol}`)}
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
                  <div className={`treemap-symbol ${isLarge ? 'large' : isMedium ? 'medium' : 'small'}`}>
                    {item.symbol}
                  </div>
                  <div className={`treemap-change ${isLarge ? 'large' : isMedium ? 'medium' : 'small'} ${change >= 0 ? 'positive' : 'negative'}`}>
                    {change >= 0 ? '+' : ''}{change}%
                  </div>
                  {(isLarge || isMedium) && (
                    <div className={`treemap-percentage ${isLarge ? 'large' : 'medium'}`}>
                      {percentage}%
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Liste des positions */}
        <div className="section-card positions-section">
          <h3>Positions</h3>
          <div className="positions-list">
            {accountData.holdings.map((holding, index) => {
              const logoUrl = getLogoUrl(holding.symbol)
              return (
                <div key={index} className="position-row" onClick={() => holding.symbol !== 'Liquidités' && navigate(`/stock/${holding.symbol}`)}>
                  <div className="position-left">
                    {logoUrl ? (
                      <div className="position-logo-wrapper">
                        <img 
                          src={logoUrl} 
                          alt={holding.symbol}
                          className="position-logo"
                          onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.parentElement.style.background = holding.color
                          }}
                        />
                      </div>
                    ) : (
                      <div className="position-dot" style={{ background: holding.color }}></div>
                    )}
                    <div className="position-info">
                      <span className="position-symbol">{holding.symbol}</span>
                      {holding.shares > 0 && (
                        <span className="position-shares">{holding.shares} actions</span>
                      )}
                    </div>
                  </div>
                  <div className="position-right">
                    <span className="position-value">
                      {holding.value.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                    </span>
                    <span className="position-percent">
                      {((holding.value / accountData.totalValue) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Modal Ajouter des fonds */}
      {showFundingModal && (
        <div className="funding-modal-overlay" onClick={() => setShowFundingModal(false)}>
          <div className="funding-modal" onClick={(e) => e.stopPropagation()}>
            <div className="funding-modal-header">
              <h2>Ajouter des fonds</h2>
              <button className="modal-close-btn" onClick={() => setShowFundingModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <p className="funding-modal-subtitle">
              Choisissez votre méthode de versement pour {accountData.name}
            </p>

            <div className="funding-methods">
              {fundingMethods.map((method) => (
                <div 
                  key={method.id}
                  className={`funding-method ${selectedMethod?.id === method.id ? 'selected' : ''}`}
                  onClick={() => handleMethodSelect(method)}
                >
                  <div className="method-icon-wrapper">
                    <method.icon size={24} />
                  </div>
                  <div className="method-info">
                    <div className="method-title-row">
                      <span className="method-title">{method.title}</span>
                      <span className={`method-badge ${method.badgeType}`}>{method.badge}</span>
                    </div>
                    <span className="method-description">{method.description}</span>
                  </div>
                  <ChevronRight size={16} className="method-chevron" />
                </div>
              ))}
            </div>

            {selectedMethod && (
              <div className="funding-amount-section">
                <label className="amount-label">Montant à verser</label>
                <div className="amount-input-wrapper">
                  <input 
                    type="number" 
                    className="amount-input" 
                    placeholder="0.00"
                    min="10"
                    step="0.01"
                  />
                  <span className="amount-currency">€</span>
                </div>
                <div className="quick-amounts">
                  <button className="quick-amount-btn">100€</button>
                  <button className="quick-amount-btn">500€</button>
                  <button className="quick-amount-btn">1000€</button>
                  <button className="quick-amount-btn">5000€</button>
                </div>
              </div>
            )}

            <button 
              className={`confirm-funding-btn ${selectedMethod ? 'active' : ''}`}
              disabled={!selectedMethod}
              onClick={handleConfirm}
            >
              {selectedMethod ? `Continuer avec ${selectedMethod.title}` : 'Sélectionnez une méthode'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AccountDetail
