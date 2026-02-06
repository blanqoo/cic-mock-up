import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { 
  Shield,
  Home,
  Car,
  Heart,
  Umbrella,
  Smartphone,
  Plane,
  ChevronRight,
  Sparkles,
  Check,
  AlertTriangle,
  TrendingUp,
  User,
  MapPin,
  Briefcase,
  Baby,
  LayoutGrid,
  Zap
} from 'lucide-react'
import './Insurance.css'

const Insurance = () => {
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState('recommendations') // 'recommendations' or 'catalog'
  const [aiEnabled, setAiEnabled] = useState(true)
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [showFullAnalysis, setShowFullAnalysis] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Simulation de l'analyse IA
  useEffect(() => {
    if (aiEnabled) {
      setIsAnalyzing(true)
      const timer = setTimeout(() => {
        setIsAnalyzing(false)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [aiEnabled])

  // Profil utilisateur (données CIC)
  const userProfile = {
    name: 'Jean Dupont',
    age: 34,
    situation: 'Marié',
    children: 2,
    profession: 'Cadre',
    city: 'Paris',
    homeOwner: true,
    hasVehicle: true,
    vehicleType: 'Peugeot 3008',
    hasLoan: true,
    loanType: 'Immobilier',
    monthlyIncome: 4500,
    riskProfile: 'Modéré'
  }

  // Synthèse IA
  const aiAnalysis = {
    summary: `En tant que ${userProfile.profession.toLowerCase()} de ${userProfile.age} ans, ${userProfile.situation.toLowerCase()} avec ${userProfile.children} enfants et propriétaire à ${userProfile.city}, votre profil nécessite une couverture complète adaptée à votre situation familiale.`,
    highlights: [
      {
        icon: Home,
        title: 'Propriétaire',
        detail: 'Assurance habitation recommandée',
        status: 'warning'
      },
      {
        icon: Car,
        title: 'Véhicule',
        detail: `${userProfile.vehicleType} - Couverture tous risques conseillée`,
        status: 'warning'
      },
      {
        icon: Baby,
        title: 'Famille',
        detail: `${userProfile.children} enfants - Protection familiale importante`,
        status: 'success'
      },
      {
        icon: Briefcase,
        title: 'Prêt immobilier',
        detail: 'Assurance emprunteur active',
        status: 'success'
      }
    ],
    score: 72,
    recommendation: "Nous vous recommandons de souscrire à une assurance habitation et d'optimiser votre couverture auto pour une protection complète."
  }

  // Catégories d'assurances
  const insuranceCategories = [
    { id: 'all', label: 'Toutes' },
    { id: 'habitation', label: 'Habitation' },
    { id: 'auto', label: 'Auto & Moto' },
    { id: 'sante', label: 'Santé' },
    { id: 'prevoyance', label: 'Prévoyance' },
    { id: 'loisirs', label: 'Loisirs' },
  ]

  // Assurances actuelles
  const currentInsurances = [
    { id: 1, name: 'Assurance Emprunteur', type: 'emprunteur', monthly: 45.00, status: 'active' },
  ]

  // Catalogue complet des assurances
  const allInsurances = [
    // Habitation
    { id: 'hab-proprio', category: 'habitation', icon: Home, name: 'Habitation Propriétaire', description: 'Protection complète pour votre logement', monthlyFrom: 18.90 },
    { id: 'hab-locataire', category: 'habitation', icon: Home, name: 'Habitation Locataire', description: 'Assurance multirisque locataire', monthlyFrom: 12.50 },
    { id: 'hab-pno', category: 'habitation', icon: Home, name: 'Propriétaire Non Occupant', description: 'Pour vos biens mis en location', monthlyFrom: 8.90 },
    // Auto & Moto
    { id: 'auto-tiers', category: 'auto', icon: Car, name: 'Auto Tiers', description: 'Responsabilité civile obligatoire', monthlyFrom: 25.00 },
    { id: 'auto-tous-risques', category: 'auto', icon: Car, name: 'Auto Tous Risques', description: 'Couverture maximale pour votre véhicule', monthlyFrom: 52.00 },
    { id: 'moto', category: 'auto', icon: Car, name: 'Moto & Scooter', description: 'Assurance deux-roues complète', monthlyFrom: 18.00 },
    // Santé
    { id: 'sante-solo', category: 'sante', icon: Heart, name: 'Santé Individuelle', description: 'Complémentaire santé personnalisée', monthlyFrom: 45.00 },
    { id: 'sante-famille', category: 'sante', icon: Heart, name: 'Santé Famille', description: 'Couverture santé pour toute la famille', monthlyFrom: 89.00 },
    { id: 'sante-senior', category: 'sante', icon: Heart, name: 'Santé Senior', description: 'Adaptée aux besoins des plus de 55 ans', monthlyFrom: 75.00 },
    // Prévoyance
    { id: 'prevoyance-deces', category: 'prevoyance', icon: Umbrella, name: 'Capital Décès', description: 'Protection financière de vos proches', monthlyFrom: 15.00 },
    { id: 'prevoyance-famille', category: 'prevoyance', icon: Umbrella, name: 'Prévoyance Familiale', description: 'Rente et capital pour votre famille', monthlyFrom: 24.50 },
    { id: 'prevoyance-accident', category: 'prevoyance', icon: Umbrella, name: 'Garantie Accidents', description: 'Indemnisation en cas d\'accident', monthlyFrom: 9.90 },
    { id: 'emprunteur', category: 'prevoyance', icon: Umbrella, name: 'Assurance Emprunteur', description: 'Sécurisez votre prêt immobilier', monthlyFrom: 35.00 },
    // Loisirs
    { id: 'mobile', category: 'loisirs', icon: Smartphone, name: 'Appareils Mobiles', description: 'Protection smartphone et tablette', monthlyFrom: 9.90 },
    { id: 'voyage', category: 'loisirs', icon: Plane, name: 'Assurance Voyage', description: 'Voyagez l\'esprit tranquille', monthlyFrom: 4.90 },
    { id: 'ski', category: 'loisirs', icon: Plane, name: 'Assurance Ski', description: 'Couverture sports d\'hiver', monthlyFrom: 3.50 },
    { id: 'animaux', category: 'loisirs', icon: Heart, name: 'Santé Animaux', description: 'Frais vétérinaires de vos compagnons', monthlyFrom: 19.90 },
  ]

  // Filtrer par catégorie
  const filteredCatalog = selectedCategory === 'all' 
    ? allInsurances 
    : allInsurances.filter(ins => ins.category === selectedCategory)

  // Assurances recommandées
  const recommendedInsurances = [
    {
      id: 'habitation',
      detailId: 'hab-proprio',
      icon: Home,
      name: 'Assurance Habitation',
      description: 'Protection complète de votre logement et responsabilité civile',
      monthlyFrom: 18.90,
      match: 98,
      highlight: true,
      features: ['Vol & Cambriolage', 'Dégâts des eaux', 'Responsabilité civile', 'Assistance 24/7'],
      reason: 'Essentielle pour votre appartement parisien'
    },
    {
      id: 'auto',
      detailId: 'auto-tous-risques',
      icon: Car,
      name: 'Assurance Auto',
      description: 'Tous risques pour votre Peugeot 3008',
      monthlyFrom: 52.00,
      match: 95,
      highlight: true,
      features: ['Tous risques', 'Assistance 0km', 'Véhicule de remplacement', 'Bris de glace'],
      reason: 'Adaptée à votre véhicule récent'
    },
    {
      id: 'sante',
      detailId: 'sante-famille',
      icon: Heart,
      name: 'Complémentaire Santé',
      description: 'Couverture santé familiale optimale',
      monthlyFrom: 89.00,
      match: 88,
      highlight: false,
      features: ['Hospitalisation', 'Optique & Dentaire', 'Médecines douces', 'Téléconsultation'],
      reason: 'Protection santé pour toute la famille'
    },
    {
      id: 'prevoyance',
      detailId: 'prevoyance-famille',
      icon: Umbrella,
      name: 'Prévoyance Familiale',
      description: 'Protection de vos proches en cas d\'accident',
      monthlyFrom: 24.50,
      match: 85,
      highlight: false,
      features: ['Capital décès', 'Rente éducation', 'Invalidité', 'Incapacité'],
      reason: 'Sécurisez l\'avenir de vos enfants'
    },
    {
      id: 'mobile',
      detailId: 'mobile',
      icon: Smartphone,
      name: 'Assurance Appareils',
      description: 'Protection de vos appareils électroniques',
      monthlyFrom: 9.90,
      match: 60,
      highlight: false,
      features: ['Casse accidentelle', 'Vol', 'Oxydation', 'Remplacement rapide'],
      reason: 'Pour vos smartphones et tablettes'
    },
    {
      id: 'voyage',
      detailId: 'voyage',
      icon: Plane,
      name: 'Assurance Voyage',
      description: 'Voyagez l\'esprit tranquille',
      monthlyFrom: 4.90,
      match: 45,
      highlight: false,
      features: ['Annulation', 'Rapatriement', 'Bagages', 'Frais médicaux'],
      reason: 'Pour vos vacances en famille'
    },
  ]

  return (
    <div className="insurance-page">
      <Header title="Assurances" />

      <div className="insurance-content">
        {/* View Mode Toggle */}
        <div className="view-mode-toggle">
          <button 
            className={`view-mode-btn ${viewMode === 'recommendations' ? 'active' : ''}`}
            onClick={() => setViewMode('recommendations')}
          >
            <Zap size={16} />
            <span>Recommandations</span>
          </button>
          <button 
            className={`view-mode-btn ${viewMode === 'catalog' ? 'active' : ''}`}
            onClick={() => setViewMode('catalog')}
          >
            <LayoutGrid size={16} />
            <span>Catalogue</span>
          </button>
        </div>

        {viewMode === 'recommendations' && (
        <>
        {/* Toggle IA */}
        <div className="ai-toggle-section">
          <div className="ai-toggle-left">
            <Sparkles size={18} />
            <div className="ai-toggle-info">
              <span className="ai-toggle-title">Analyse des besoins par IA</span>
              <span className="ai-toggle-desc">Recommandations personnalisées</span>
            </div>
          </div>
          <button 
            className={`ai-toggle-switch ${aiEnabled ? 'active' : ''}`}
            onClick={() => setAiEnabled(!aiEnabled)}
          >
            <div className="toggle-track">
              <div className="toggle-thumb"></div>
            </div>
          </button>
        </div>

        {/* Synthèse IA */}
        {aiEnabled && (
        <div className="ai-analysis-card">
          <div className="ai-header">
            <div className="ai-badge">
              <Sparkles size={16} />
              <span>Analyse IA</span>
            </div>
            {!isAnalyzing && (
              <div className="protection-score">
                <span className="score-value">{aiAnalysis.score}%</span>
                <span className="score-label">protégé</span>
              </div>
            )}
          </div>

          {isAnalyzing ? (
            <div className="ai-loading">
              <div className="ai-loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p>Analyse de votre profil en cours...</p>
            </div>
          ) : (
            <>
              <div className="ai-summary">
                <p>{aiAnalysis.summary}</p>
              </div>

              <button 
                className="view-analysis-btn"
                onClick={() => setShowFullAnalysis(!showFullAnalysis)}
              >
                {showFullAnalysis ? 'Masquer les détails' : 'Voir l\'analyse complète'}
              </button>

              {showFullAnalysis && (
                <>
                  <div className="ai-highlights">
                    {aiAnalysis.highlights.map((item, idx) => (
                      <div key={idx} className={`highlight-item ${item.status}`}>
                        <div className="highlight-icon">
                          <item.icon size={18} />
                        </div>
                        <div className="highlight-info">
                          <span className="highlight-title">{item.title}</span>
                          <span className="highlight-detail">{item.detail}</span>
                        </div>
                        {item.status === 'success' ? (
                          <Check size={18} className="highlight-status success" />
                        ) : (
                          <AlertTriangle size={18} className="highlight-status warning" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="ai-recommendation">
                    <TrendingUp size={18} />
                    <p>{aiAnalysis.recommendation}</p>
                  </div>

                  <div className="full-analysis">
                    <h4>Votre profil CIC</h4>
                    <div className="profile-grid">
                      <div className="profile-item">
                        <User size={16} />
                        <span>{userProfile.age} ans • {userProfile.situation}</span>
                      </div>
                      <div className="profile-item">
                        <Baby size={16} />
                        <span>{userProfile.children} enfants</span>
                      </div>
                      <div className="profile-item">
                        <Briefcase size={16} />
                        <span>{userProfile.profession}</span>
                      </div>
                      <div className="profile-item">
                        <MapPin size={16} />
                        <span>{userProfile.city}</span>
                      </div>
                      <div className="profile-item">
                        <Home size={16} />
                        <span>Propriétaire</span>
                      </div>
                      <div className="profile-item">
                        <Car size={16} />
                        <span>{userProfile.vehicleType}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
        )}

        {/* Assurances actuelles */}
        {currentInsurances.length > 0 && (
          <div className="insurance-section">
            <h3>Mes assurances actives</h3>
            <div className="current-insurances">
              {currentInsurances.map((ins) => (
                <div key={ins.id} className="current-insurance-card">
                  <div className="current-insurance-left">
                    <Shield size={20} />
                    <div>
                      <span className="current-insurance-name">{ins.name}</span>
                      <span className="current-insurance-status">Active</span>
                    </div>
                  </div>
                  <div className="current-insurance-right">
                    <span className="current-insurance-price">{ins.monthly.toFixed(2)}€/mois</span>
                    <ChevronRight size={16} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Assurances recommandées */}
        <div className="insurance-section">
          <h3>{aiEnabled ? 'Recommandées pour vous' : 'Nos assurances'}</h3>
          <div className="recommended-insurances">
            {recommendedInsurances.map((insurance) => (
              <div 
                key={insurance.id} 
                className={`insurance-card ${aiEnabled && insurance.highlight ? 'highlighted' : ''}`}
              >
                {aiEnabled && insurance.highlight && (
                  <div className="match-badge">
                    <Sparkles size={12} />
                    {insurance.match}% compatible
                  </div>
                )}
                
                <div className="insurance-card-header">
                  <div className="insurance-icon">
                    <insurance.icon size={24} />
                  </div>
                  <div className="insurance-info">
                    <h4>{insurance.name}</h4>
                    <p>{insurance.description}</p>
                  </div>
                </div>

                {aiEnabled && (
                  <div className="insurance-reason">
                    <Sparkles size={14} />
                    <span>{insurance.reason}</span>
                  </div>
                )}

                <div className="insurance-features">
                  {insurance.features.slice(0, 4).map((feature, idx) => (
                    <div key={idx} className="feature-tag">
                      <Check size={12} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="insurance-card-footer">
                  <div className="insurance-price">
                    <span className="price-from">À partir de</span>
                    <span className="price-value">{insurance.monthlyFrom.toFixed(2)}€</span>
                    <span className="price-period">/mois</span>
                  </div>
                  <button 
                    className="subscribe-btn"
                    onClick={() => navigate(`/insurance/${insurance.detailId}`)}
                  >
                    Découvrir
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Conseiller */}
        <div className="advisor-cta">
          <div className="advisor-cta-content">
            <h4>Besoin de conseils ?</h4>
            <p>Nos conseillers sont disponibles pour vous accompagner</p>
          </div>
          <button className="advisor-cta-btn" onClick={() => navigate('/advisor')}>Prendre RDV</button>
        </div>
        </>
        )}

        {/* Catalogue View */}
        {viewMode === 'catalog' && (
          <div className="catalog-view">
            {/* Category Filter */}
            <div className="category-filter">
              {insuranceCategories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Insurance List by Category */}
            <div className="catalog-list">
              {selectedCategory === 'all' ? (
                // Grouped by category
                insuranceCategories.filter(c => c.id !== 'all').map((category) => {
                  const categoryInsurances = allInsurances.filter(ins => ins.category === category.id)
                  if (categoryInsurances.length === 0) return null
                  return (
                    <div key={category.id} className="catalog-category-group">
                      <h3 className="catalog-category-title">{category.label}</h3>
                      <div className="catalog-items">
                        {categoryInsurances.map((insurance) => (
                          <div 
                            key={insurance.id} 
                            className="catalog-item"
                            onClick={() => navigate(`/insurance/${insurance.id}`)}
                          >
                            <div className="catalog-item-icon">
                              <insurance.icon size={22} />
                            </div>
                            <div className="catalog-item-info">
                              <span className="catalog-item-name">{insurance.name}</span>
                              <span className="catalog-item-desc">{insurance.description}</span>
                            </div>
                            <div className="catalog-item-right">
                              <span className="catalog-item-price">
                                dès {insurance.monthlyFrom.toFixed(2)}€/mois
                              </span>
                              <ChevronRight size={16} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })
              ) : (
                // Filtered list
                <div className="catalog-items">
                  {filteredCatalog.map((insurance) => (
                    <div 
                      key={insurance.id} 
                      className="catalog-item"
                      onClick={() => navigate(`/insurance/${insurance.id}`)}
                    >
                      <div className="catalog-item-icon">
                        <insurance.icon size={22} />
                      </div>
                      <div className="catalog-item-info">
                        <span className="catalog-item-name">{insurance.name}</span>
                        <span className="catalog-item-desc">{insurance.description}</span>
                      </div>
                      <div className="catalog-item-right">
                        <span className="catalog-item-price">
                          dès {insurance.monthlyFrom.toFixed(2)}€/mois
                        </span>
                        <ChevronRight size={16} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Conseiller */}
            <div className="advisor-cta">
              <div className="advisor-cta-content">
                <h4>Besoin de conseils ?</h4>
                <p>Nos conseillers sont disponibles pour vous accompagner</p>
              </div>
              <button className="advisor-cta-btn" onClick={() => navigate('/advisor')}>Prendre RDV</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Insurance
