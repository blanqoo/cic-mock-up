import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { 
  CreditCard,
  Lock,
  Unlock,
  Globe,
  Smartphone,
  ShoppingBag,
  Settings,
  Eye,
  EyeOff,
  ChevronRight,
  AlertCircle,
  Check,
  Copy
} from 'lucide-react'
import './Card.css'

const Card = () => {
  const navigate = useNavigate()
  const [showCardNumber, setShowCardNumber] = useState(false)
  const [cardLocked, setCardLocked] = useState(false)

  // Données de la carte
  const card = {
    type: 'Visa Premier',
    number: '4970 1234 5678 4521',
    maskedNumber: '•••• •••• •••• 4521',
    holder: 'JEAN DUPONT',
    expiry: '12/27',
    cvv: '***',
    linkedAccount: 'Compte Courant',
    monthlyLimit: 3000,
    monthlySpent: 1245.80,
    contactlessLimit: 50,
    onlineEnabled: true,
    contactlessEnabled: true,
    internationalEnabled: true,
  }

  // Dernières transactions carte
  const recentTransactions = [
    { id: 1, merchant: 'Carrefour Market', amount: -67.85, date: "Aujourd'hui", type: 'contactless' },
    { id: 2, merchant: 'Starbucks', amount: -5.40, date: "Aujourd'hui", type: 'contactless' },
    { id: 3, merchant: 'Amazon.fr', amount: -34.99, date: 'Hier', type: 'online' },
    { id: 4, merchant: 'Station Total', amount: -65.00, date: 'Hier', type: 'chip' },
  ]

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(card.number.replace(/\s/g, ''))
  }

  const spentPercentage = (card.monthlySpent / card.monthlyLimit) * 100

  return (
    <div className="card-page">
      <Header title="Carte" showBack={true} onBack={() => navigate(-1)} />

      <div className="card-content">
        {/* Carte visuelle */}
        <div className={`card-visual ${cardLocked ? 'locked' : ''}`}>
          <div className="card-visual-top">
            <span className="card-type">{card.type}</span>
            <div className="card-chip"></div>
          </div>
          
          <div className="card-number-row">
            <span className="card-number">
              {showCardNumber ? card.number : card.maskedNumber}
            </span>
            <button className="toggle-number-btn" onClick={() => setShowCardNumber(!showCardNumber)}>
              {showCardNumber ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {showCardNumber && (
              <button className="copy-btn" onClick={handleCopyNumber}>
                <Copy size={16} />
              </button>
            )}
          </div>

          <div className="card-visual-bottom">
            <div className="card-holder">
              <span className="card-label">Titulaire</span>
              <span className="card-value">{card.holder}</span>
            </div>
            <div className="card-expiry">
              <span className="card-label">Expire</span>
              <span className="card-value">{card.expiry}</span>
            </div>
          </div>

          {cardLocked && (
            <div className="card-locked-overlay">
              <Lock size={32} />
              <span>Carte bloquée</span>
            </div>
          )}
        </div>

        {/* Actions rapides */}
        <div className="card-quick-actions">
          <button 
            className={`card-action-btn ${cardLocked ? 'danger' : ''}`}
            onClick={() => setCardLocked(!cardLocked)}
          >
            {cardLocked ? <Unlock size={20} /> : <Lock size={20} />}
            <span>{cardLocked ? 'Débloquer' : 'Bloquer'}</span>
          </button>
          <button className="card-action-btn">
            <Settings size={20} />
            <span>Paramètres</span>
          </button>
        </div>

        {/* Plafond mensuel */}
        <div className="card-section">
          <h3>Plafond mensuel</h3>
          <div className="limit-card">
            <div className="limit-info">
              <span className="limit-spent">
                {card.monthlySpent.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
              </span>
              <span className="limit-separator">/</span>
              <span className="limit-total">
                {card.monthlyLimit.toLocaleString('fr-FR')}€
              </span>
            </div>
            <div className="limit-bar">
              <div 
                className="limit-fill"
                style={{ width: `${Math.min(spentPercentage, 100)}%` }}
              ></div>
            </div>
            <span className="limit-remaining">
              Reste {(card.monthlyLimit - card.monthlySpent).toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
            </span>
          </div>
        </div>

        {/* Options de la carte */}
        <div className="card-section">
          <h3>Options</h3>
          <div className="card-options">
            <div className="option-row">
              <div className="option-left">
                <div className="option-icon">
                  <Globe size={18} />
                </div>
                <div className="option-info">
                  <span className="option-name">Paiements internationaux</span>
                  <span className="option-desc">Utilisable à l'étranger</span>
                </div>
              </div>
              <div className={`option-toggle ${card.internationalEnabled ? 'active' : ''}`}>
                <div className="toggle-dot"></div>
              </div>
            </div>

            <div className="option-row">
              <div className="option-left">
                <div className="option-icon">
                  <Smartphone size={18} />
                </div>
                <div className="option-info">
                  <span className="option-name">Paiements sans contact</span>
                  <span className="option-desc">Limite : {card.contactlessLimit}€</span>
                </div>
              </div>
              <div className={`option-toggle ${card.contactlessEnabled ? 'active' : ''}`}>
                <div className="toggle-dot"></div>
              </div>
            </div>

            <div className="option-row">
              <div className="option-left">
                <div className="option-icon">
                  <ShoppingBag size={18} />
                </div>
                <div className="option-info">
                  <span className="option-name">Paiements en ligne</span>
                  <span className="option-desc">Achats sur internet</span>
                </div>
              </div>
              <div className={`option-toggle ${card.onlineEnabled ? 'active' : ''}`}>
                <div className="toggle-dot"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions récentes */}
        <div className="card-section">
          <div className="section-header-row">
            <h3>Transactions récentes</h3>
            <button className="text-link" onClick={() => navigate('/account/courant')}>
              Tout voir
            </button>
          </div>
          <div className="card-transactions">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="card-tx-row">
                <div className="card-tx-icon">
                  <CreditCard size={16} />
                </div>
                <div className="card-tx-info">
                  <span className="card-tx-merchant">{tx.merchant}</span>
                  <span className="card-tx-date">{tx.date} • {tx.type === 'contactless' ? 'Sans contact' : tx.type === 'online' ? 'En ligne' : 'Puce'}</span>
                </div>
                <span className="card-tx-amount">
                  {tx.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Aide */}
        <div className="card-help">
          <AlertCircle size={18} />
          <span>Carte perdue ou volée ? <strong>Faites opposition</strong></span>
          <ChevronRight size={16} />
        </div>
      </div>
    </div>
  )
}

export default Card
