import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { 
  ChevronRight, 
  Send, 
  CreditCard,
  FileText,
  Phone,
  Mail,
  Calendar,
  User,
  TrendingUp,
  ShoppingBag,
  Coffee,
  Car,
  Home,
  Smartphone,
  MoreHorizontal,
  Eye,
  EyeOff,
  Shield,
  Sparkles
} from 'lucide-react'
import './Dashboard.css'

const Dashboard = () => {
  const navigate = useNavigate()
  const [hideAmounts, setHideAmounts] = useState(false)

  // Données utilisateur
  const user = {
    firstName: 'Jean',
    lastName: 'Dupont',
  }

  // Compte Courant
  const compteCourant = {
    id: 'courant',
    name: 'Compte Courant',
    balance: 3245.80,
    iban: '•••• 9012',
    transactions: [
      { id: 1, type: 'expense', label: 'Carrefour Market', amount: -67.85, date: "Aujourd'hui", icon: ShoppingBag },
      { id: 2, type: 'expense', label: 'Starbucks', amount: -5.40, date: "Aujourd'hui", icon: Coffee },
      { id: 3, type: 'expense', label: 'Station Total', amount: -65.00, date: 'Hier', icon: Car },
      { id: 4, type: 'expense', label: 'Loyer Février', amount: -850.00, date: '01/02', icon: Home },
      { id: 5, type: 'expense', label: 'Free Mobile', amount: -19.99, date: '01/02', icon: Smartphone },
    ]
  }

  // Tous les comptes
  const accounts = [
    { id: 'livret-a', name: 'Livret A', balance: 22950.00, type: 'savings' },
    { id: 'ldds', name: 'LDDS', balance: 12000.00, type: 'savings' },
    { id: 'pel', name: 'PEL', balance: 35420.00, type: 'savings' },
  ]

  // Crédits
  const credits = [
    { id: 'pret-immo', name: 'Prêt Immobilier', remaining: 145230.50, monthly: 892.50, nextDate: '05/02' },
    { id: 'pret-auto', name: 'Prêt Auto', remaining: 8450.00, monthly: 285.00, nextDate: '10/02' },
  ]

  // Conseiller
  const conseiller = {
    name: 'Marie Laurent',
    title: 'Conseillère',
    agency: 'CIC Paris Opéra',
  }

  // Actions rapides
  const quickActions = [
    { id: 'transfer', icon: Send, label: 'Virement', path: '/transfer' },
    { id: 'card', icon: CreditCard, label: 'Carte', path: '/card' },
    { id: 'documents', icon: FileText, label: 'Documents', path: '/documents' },
    { id: 'more', icon: MoreHorizontal, label: 'Plus', path: null },
  ]

  const formatAmount = (amount) => {
    if (hideAmounts) return '••••••'
    return amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 }) + '€'
  }

  // 3 dernières dépenses uniquement
  const lastExpenses = compteCourant.transactions.filter(t => t.type === 'expense').slice(0, 3)

  const totalSavings = accounts.reduce((sum, a) => sum + a.balance, 0)
  const totalCredits = credits.reduce((sum, c) => sum + c.remaining, 0)

  return (
    <div className="dashboard">
      <Header title="Accueil" />
      
      <div className="dashboard-content">
        {/* Header coloré avec solde compte courant */}
        <div className="main-balance-card" onClick={() => navigate('/account/courant')}>
          <div className="main-balance-top">
            <div className="main-balance-greeting">
              <span>Bonjour {user.firstName}</span>
              <button className="hide-btn-white" onClick={(e) => { e.stopPropagation(); setHideAmounts(!hideAmounts); }}>
                {hideAmounts ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <span className="main-balance-label">Compte Courant</span>
          </div>
          
          <div className="main-balance-amount">
            {formatAmount(compteCourant.balance)}
          </div>
          
          <div className="main-balance-bottom">
            <span className="main-balance-iban">{compteCourant.iban}</span>
            <ChevronRight size={18} />
          </div>

          {/* 3 dernières dépenses */}
          <div className="recent-expenses">
            {lastExpenses.map((tx) => (
              <div key={tx.id} className="expense-item">
                <div className="expense-icon">
                  <tx.icon size={14} />
                </div>
                <span className="expense-label">{tx.label}</span>
                <span className="expense-amount">
                  {hideAmounts ? '••••' : Math.abs(tx.amount).toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions rapides */}
        <div className="quick-actions-minimal">
          {quickActions.map((action) => (
            <button 
              key={action.id} 
              className="quick-action-minimal"
              onClick={() => action.path && navigate(action.path)}
            >
              <action.icon size={20} />
              <span>{action.label}</span>
            </button>
          ))}
        </div>

        {/* Conseiller */}
        <div className="advisor-card-minimal" onClick={() => navigate('/advisor')}>
          <div className="advisor-left">
            <div className="advisor-avatar-minimal">
              <User size={20} />
            </div>
            <div className="advisor-info-minimal">
              <span className="advisor-name-minimal">{conseiller.name}</span>
              <span className="advisor-role">{conseiller.title} • {conseiller.agency}</span>
            </div>
          </div>
          <div className="advisor-actions-minimal">
            <button className="advisor-btn" onClick={(e) => { e.stopPropagation(); navigate('/advisor'); }}><Phone size={18} /></button>
            <button className="advisor-btn" onClick={(e) => { e.stopPropagation(); navigate('/advisor'); }}><Mail size={18} /></button>
            <button className="advisor-btn" onClick={(e) => { e.stopPropagation(); navigate('/advisor'); }}><Calendar size={18} /></button>
          </div>
        </div>

        {/* Épargne */}
        <div className="accounts-card">
          <div className="card-header">
            <h2>Épargne</h2>
            <span className="header-total">{formatAmount(totalSavings)}</span>
          </div>
          
          {accounts.map((account) => (
            <div key={account.id} className="account-item" onClick={() => navigate(`/account/${account.id}`)}>
              <span className="account-name">{account.name}</span>
              <div className="account-item-right">
                <span className="account-balance">{formatAmount(account.balance)}</span>
                <ChevronRight size={16} />
              </div>
            </div>
          ))}
        </div>

        {/* Crédits */}
        <div className="accounts-card">
          <div className="card-header">
            <h2>Crédits</h2>
            <span className="header-total negative">{formatAmount(totalCredits)}</span>
          </div>
          
          {credits.map((credit) => (
            <div key={credit.id} className="account-item" onClick={() => navigate(`/account/${credit.id}`)}>
              <div className="account-item-left">
                <span className="account-name">{credit.name}</span>
                <span className="account-sub">Échéance {credit.nextDate} • {formatAmount(credit.monthly)}</span>
              </div>
              <div className="account-item-right">
                <span className="account-balance negative">{formatAmount(credit.remaining)}</span>
                <ChevronRight size={16} />
              </div>
            </div>
          ))}
        </div>

        {/* Investissements */}
        <div className="invest-card" onClick={() => navigate('/market')}>
          <div className="invest-left">
            <TrendingUp size={20} />
            <div>
              <span className="invest-title">Investissements</span>
              <span className="invest-sub">PEA, Compte-Titres, Assurance Vie</span>
            </div>
          </div>
          <ChevronRight size={18} />
        </div>

        {/* Assurances */}
        <div className="insurance-card-home" onClick={() => navigate('/insurance')}>
          <div className="insurance-card-left">
            <div className="insurance-icon-home">
              <Shield size={20} />
            </div>
            <div>
              <span className="insurance-title-home">Mes Assurances</span>
              <span className="insurance-sub-home">Recommandations personnalisées</span>
            </div>
          </div>
          <div className="insurance-card-right">
            <div className="ai-badge-small">
              <Sparkles size={12} />
              <span>IA</span>
            </div>
            <ChevronRight size={18} />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard
