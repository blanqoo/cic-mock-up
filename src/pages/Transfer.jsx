import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { 
  ChevronRight, 
  ArrowRightLeft, 
  User, 
  Building2, 
  Clock, 
  Plus,
  Search,
  Check,
  Send,
  RefreshCw,
  Smartphone,
  Zap
} from 'lucide-react'
import './Transfer.css'

const Transfer = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [transferType, setTransferType] = useState(null)
  const [selectedFrom, setSelectedFrom] = useState(null)
  const [selectedTo, setSelectedTo] = useState(null)
  const [amount, setAmount] = useState('')
  const [searchBenef, setSearchBenef] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')

  // Mes comptes
  const myAccounts = [
    { id: 'courant', name: 'Compte Courant', balance: 3245.80, iban: '•••• 9012' },
    { id: 'livret-a', name: 'Livret A', balance: 22950.00, iban: '•••• 4521' },
    { id: 'ldds', name: 'LDDS', balance: 12000.00, iban: '•••• 7845' },
  ]

  // Bénéficiaires
  const beneficiaries = [
    { id: 1, name: 'Marie Dupont', iban: 'FR76 •••• •••• 4521', type: 'personal', recent: true },
    { id: 2, name: 'Pierre Martin', iban: 'FR76 •••• •••• 8745', type: 'personal', recent: true },
    { id: 3, name: 'EDF', iban: 'FR76 •••• •••• 1234', type: 'company', recent: false },
    { id: 4, name: 'Free', iban: 'FR76 •••• •••• 5678', type: 'company', recent: false },
    { id: 5, name: 'Propriétaire (Loyer)', iban: 'FR76 •••• •••• 9999', type: 'personal', recent: true },
  ]

  // Virements récents
  const recentTransfers = [
    { id: 1, to: 'Marie Dupont', amount: 150.00, date: '02/02' },
    { id: 2, to: 'Propriétaire (Loyer)', amount: 850.00, date: '01/02' },
    { id: 3, to: 'Pierre Martin', amount: 50.00, date: '28/01' },
  ]

  const filteredBeneficiaries = beneficiaries.filter(b => 
    b.name.toLowerCase().includes(searchBenef.toLowerCase())
  )

  const handleConfirm = () => {
    // Simulation de confirmation
    setStep(5)
  }

  // Types de virement
  const transferTypes = [
    { 
      id: 'classic', 
      icon: Send, 
      title: 'Virement classique', 
      description: 'Vers un compte bancaire (IBAN)',
      delay: '1-2 jours ouvrés'
    },
    { 
      id: 'recurring', 
      icon: RefreshCw, 
      title: 'Virement récurrent', 
      description: 'Programmez un virement automatique',
      delay: 'Selon fréquence choisie'
    },
    { 
      id: 'wero', 
      icon: Zap, 
      title: 'Wero / Numéro de téléphone', 
      description: 'Envoi instantané par numéro mobile',
      delay: 'Instantané',
      badge: 'Nouveau'
    },
  ]

  const handleSelectType = (type) => {
    setTransferType(type)
    setStep(1)
  }

  return (
    <div className="transfer-page">
      <Header title="Virement" showBack={true} onBack={() => step > 0 ? setStep(step - 1) : navigate(-1)} />

      <div className="transfer-content">
        {/* Étape 0: Choix du type de virement */}
        {step === 0 && (
          <>
            <div className="transfer-step-header">
              <h2>Quel type de virement ?</h2>
              <p className="step-subtitle">Choisissez le mode d'envoi adapté à votre besoin</p>
            </div>

            <div className="transfer-types">
              {transferTypes.map((type) => (
                <div 
                  key={type.id}
                  className="transfer-type-card"
                  onClick={() => handleSelectType(type.id)}
                >
                  <div className="transfer-type-icon">
                    <type.icon size={24} />
                  </div>
                  <div className="transfer-type-info">
                    <div className="transfer-type-title-row">
                      <span className="transfer-type-title">{type.title}</span>
                      {type.badge && <span className="type-badge">{type.badge}</span>}
                    </div>
                    <span className="transfer-type-desc">{type.description}</span>
                    <span className="transfer-type-delay">{type.delay}</span>
                  </div>
                  <ChevronRight size={18} className="transfer-type-chevron" />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Étape 1: Sélection du compte source */}
        {step === 1 && transferType !== 'wero' && (
          <>
            <div className="transfer-step-header">
              <span className="step-number">1/{transferType === 'recurring' ? '4' : '3'}</span>
              <h2>Compte à débiter</h2>
            </div>

            <div className="accounts-list">
              {myAccounts.map((account) => (
                <div 
                  key={account.id}
                  className={`account-select-card ${selectedFrom?.id === account.id ? 'selected' : ''}`}
                  onClick={() => setSelectedFrom(account)}
                >
                  <div className="account-select-info">
                    <span className="account-select-name">{account.name}</span>
                    <span className="account-select-iban">{account.iban}</span>
                  </div>
                  <div className="account-select-right">
                    <span className="account-select-balance">
                      {account.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                    </span>
                    {selectedFrom?.id === account.id && (
                      <div className="check-icon"><Check size={16} /></div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button 
              className="transfer-next-btn"
              disabled={!selectedFrom}
              onClick={() => setStep(2)}
            >
              Continuer
            </button>
          </>
        )}

        {/* Étape 1 Wero: Numéro de téléphone */}
        {step === 1 && transferType === 'wero' && (
          <>
            <div className="transfer-step-header">
              <span className="step-number wero">1/3</span>
              <h2>Destinataire</h2>
              <p className="step-subtitle">Entrez le numéro de téléphone du bénéficiaire</p>
            </div>

            <div className="wero-input-section">
              <div className="phone-input-wrapper">
                <span className="phone-prefix">+33</span>
                <input 
                  type="tel"
                  className="phone-input"
                  placeholder="6 12 34 56 78"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  maxLength={14}
                />
              </div>
              <p className="wero-info">
                <Zap size={14} />
                Le destinataire recevra l'argent instantanément sur son compte Wero
              </p>
            </div>

            <div className="wero-contacts">
              <h3>Contacts récents</h3>
              <div className="wero-contact-item" onClick={() => setPhoneNumber('6 12 34 56 78')}>
                <div className="wero-contact-avatar">ML</div>
                <div className="wero-contact-info">
                  <span className="wero-contact-name">Marie Laurent</span>
                  <span className="wero-contact-phone">+33 6 12 34 56 78</span>
                </div>
              </div>
              <div className="wero-contact-item" onClick={() => setPhoneNumber('6 98 76 54 32')}>
                <div className="wero-contact-avatar">PM</div>
                <div className="wero-contact-info">
                  <span className="wero-contact-name">Pierre Martin</span>
                  <span className="wero-contact-phone">+33 6 98 76 54 32</span>
                </div>
              </div>
            </div>

            <button 
              className="transfer-next-btn wero"
              disabled={phoneNumber.replace(/\s/g, '').length < 9}
              onClick={() => setStep(2)}
            >
              Continuer
            </button>
          </>
        )}

        {/* Étape 2: Sélection du bénéficiaire (classique/récurrent) */}
        {step === 2 && transferType !== 'wero' && (
          <>
            <div className="transfer-step-header">
              <span className="step-number">2/{transferType === 'recurring' ? '4' : '3'}</span>
              <h2>Bénéficiaire</h2>
            </div>

            <div className="search-benef">
              <Search size={18} />
              <input 
                type="text"
                placeholder="Rechercher un bénéficiaire"
                value={searchBenef}
                onChange={(e) => setSearchBenef(e.target.value)}
              />
            </div>

            <button className="add-benef-btn">
              <Plus size={18} />
              <span>Ajouter un bénéficiaire</span>
            </button>

            {!searchBenef && (
              <div className="recent-section">
                <h3>Récents</h3>
                <div className="recent-benef-list">
                  {beneficiaries.filter(b => b.recent).map((benef) => (
                    <div 
                      key={benef.id}
                      className={`benef-card ${selectedTo?.id === benef.id ? 'selected' : ''}`}
                      onClick={() => setSelectedTo(benef)}
                    >
                      <div className="benef-avatar">
                        {benef.type === 'personal' ? <User size={18} /> : <Building2 size={18} />}
                      </div>
                      <div className="benef-info">
                        <span className="benef-name">{benef.name}</span>
                        <span className="benef-iban">{benef.iban}</span>
                      </div>
                      {selectedTo?.id === benef.id && (
                        <div className="check-icon"><Check size={16} /></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="all-benef-section">
              <h3>Tous les bénéficiaires</h3>
              <div className="benef-list">
                {filteredBeneficiaries.map((benef) => (
                  <div 
                    key={benef.id}
                    className={`benef-card ${selectedTo?.id === benef.id ? 'selected' : ''}`}
                    onClick={() => setSelectedTo(benef)}
                  >
                    <div className="benef-avatar">
                      {benef.type === 'personal' ? <User size={18} /> : <Building2 size={18} />}
                    </div>
                    <div className="benef-info">
                      <span className="benef-name">{benef.name}</span>
                      <span className="benef-iban">{benef.iban}</span>
                    </div>
                    {selectedTo?.id === benef.id && (
                      <div className="check-icon"><Check size={16} /></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <button 
              className="transfer-next-btn"
              disabled={!selectedTo}
              onClick={() => setStep(3)}
            >
              Continuer
            </button>
          </>
        )}

        {/* Étape 2 Wero: Compte à débiter */}
        {step === 2 && transferType === 'wero' && (
          <>
            <div className="transfer-step-header">
              <span className="step-number wero">2/3</span>
              <h2>Compte à débiter</h2>
            </div>

            <div className="accounts-list">
              {myAccounts.map((account) => (
                <div 
                  key={account.id}
                  className={`account-select-card ${selectedFrom?.id === account.id ? 'selected' : ''}`}
                  onClick={() => setSelectedFrom(account)}
                >
                  <div className="account-select-info">
                    <span className="account-select-name">{account.name}</span>
                    <span className="account-select-iban">{account.iban}</span>
                  </div>
                  <div className="account-select-right">
                    <span className="account-select-balance">
                      {account.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                    </span>
                    {selectedFrom?.id === account.id && (
                      <div className="check-icon"><Check size={16} /></div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button 
              className="transfer-next-btn wero"
              disabled={!selectedFrom}
              onClick={() => setStep(3)}
            >
              Continuer
            </button>
          </>
        )}

        {/* Étape 3: Montant */}
        {step === 3 && (
          <>
            <div className="transfer-step-header">
              <span className={`step-number ${transferType === 'wero' ? 'wero' : ''}`}>3/{transferType === 'recurring' ? '4' : '3'}</span>
              <h2>Montant</h2>
            </div>

            <div className="transfer-summary-mini">
              <div className="summary-item">
                <span className="summary-label">De</span>
                <span className="summary-value">{selectedFrom?.name}</span>
              </div>
              <ArrowRightLeft size={16} className="summary-arrow" />
              <div className="summary-item">
                <span className="summary-label">Vers</span>
                <span className="summary-value">{transferType === 'wero' ? `+33 ${phoneNumber}` : selectedTo?.name}</span>
              </div>
            </div>

            <div className="amount-input-section">
              <div className="amount-input-wrapper-large">
                <input 
                  type="number"
                  className="amount-input-large"
                  placeholder="0,00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  autoFocus
                />
                <span className="amount-currency-large">€</span>
              </div>
              <span className="available-balance">
                Disponible : {selectedFrom?.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
              </span>
            </div>

            <div className="quick-amounts-large">
              <button onClick={() => setAmount('50')}>50€</button>
              <button onClick={() => setAmount('100')}>100€</button>
              <button onClick={() => setAmount('200')}>200€</button>
              <button onClick={() => setAmount('500')}>500€</button>
            </div>

            {transferType === 'wero' && (
              <div className="wero-instant-badge">
                <Zap size={16} />
                <span>Virement instantané Wero</span>
              </div>
            )}

            {transferType === 'recurring' && (
              <button 
                className="transfer-next-btn"
                disabled={!amount || parseFloat(amount) <= 0}
                onClick={() => setStep(4)}
              >
                Continuer
              </button>
            )}

            {transferType !== 'recurring' && (
              <button 
                className={`transfer-confirm-btn ${transferType === 'wero' ? 'wero' : ''}`}
                disabled={!amount || parseFloat(amount) <= 0}
                onClick={handleConfirm}
              >
                {transferType === 'wero' ? 'Envoyer maintenant' : 'Confirmer le virement'}
              </button>
            )}
          </>
        )}

        {/* Étape 4: Fréquence (récurrent uniquement) */}
        {step === 4 && transferType === 'recurring' && (
          <>
            <div className="transfer-step-header">
              <span className="step-number">4/4</span>
              <h2>Fréquence</h2>
            </div>

            <div className="frequency-options">
              <div className="frequency-option selected">
                <div className="frequency-radio"></div>
                <div className="frequency-info">
                  <span className="frequency-label">Mensuel</span>
                  <span className="frequency-desc">Le même jour chaque mois</span>
                </div>
              </div>
              <div className="frequency-option">
                <div className="frequency-radio"></div>
                <div className="frequency-info">
                  <span className="frequency-label">Hebdomadaire</span>
                  <span className="frequency-desc">Le même jour chaque semaine</span>
                </div>
              </div>
              <div className="frequency-option">
                <div className="frequency-radio"></div>
                <div className="frequency-info">
                  <span className="frequency-label">Trimestriel</span>
                  <span className="frequency-desc">Tous les 3 mois</span>
                </div>
              </div>
            </div>

            <div className="date-selection">
              <h4>Premier virement le</h4>
              <div className="date-input-wrapper">
                <input type="date" className="date-input" />
              </div>
            </div>

            <button 
              className="transfer-confirm-btn"
              onClick={handleConfirm}
            >
              Programmer le virement
            </button>
          </>
        )}

        {/* Étape finale: Confirmation */}
        {step === 5 && (
          <div className="transfer-success">
            <div className={`success-icon ${transferType === 'wero' ? 'wero' : ''}`}>
              {transferType === 'wero' ? <Zap size={40} /> : <Check size={40} />}
            </div>
            <h2>
              {transferType === 'wero' && 'Envoi Wero effectué !'}
              {transferType === 'recurring' && 'Virement programmé !'}
              {transferType === 'classic' && 'Virement effectué !'}
            </h2>
            <p className="success-amount">{parseFloat(amount).toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€</p>
            <p className="success-details">
              De {selectedFrom?.name} vers {transferType === 'wero' ? `+33 ${phoneNumber}` : selectedTo?.name}
            </p>
            {transferType === 'wero' && (
              <p className="wero-success-info">Le bénéficiaire a reçu l'argent instantanément</p>
            )}
            {transferType === 'recurring' && (
              <p className="recurring-success-info">Prochain virement prévu selon la fréquence choisie</p>
            )}
            <button className="back-home-btn" onClick={() => navigate('/')}>
              Retour à l'accueil
            </button>
          </div>
        )}

        {/* Virements récents (affiché uniquement à l'étape 0) */}
        {step === 0 && (
          <div className="recent-transfers">
            <h3>Virements récents</h3>
            {recentTransfers.map((transfer) => (
              <div key={transfer.id} className="recent-transfer-item">
                <div className="recent-transfer-icon">
                  <ArrowRightLeft size={16} />
                </div>
                <div className="recent-transfer-info">
                  <span className="recent-transfer-to">{transfer.to}</span>
                  <span className="recent-transfer-date">{transfer.date}</span>
                </div>
                <span className="recent-transfer-amount">
                  {transfer.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}€
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Transfer
