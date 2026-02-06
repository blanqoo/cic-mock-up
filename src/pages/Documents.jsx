import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { 
  FileText,
  Download,
  Calendar,
  ChevronRight,
  Search,
  Filter,
  Check,
  CreditCard,
  Home,
  TrendingUp,
  Receipt
} from 'lucide-react'
import './Documents.css'

const Documents = () => {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Catégories de documents
  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'releves', label: 'Relevés' },
    { id: 'fiscaux', label: 'Fiscaux' },
    { id: 'contrats', label: 'Contrats' },
    { id: 'courriers', label: 'Courriers' },
  ]

  // Documents
  const documents = [
    {
      id: 1,
      title: 'Relevé de compte - Janvier 2024',
      category: 'releves',
      date: '01/02/2024',
      account: 'Compte Courant',
      icon: FileText,
      size: '245 Ko',
      new: true
    },
    {
      id: 2,
      title: 'Relevé de compte - Décembre 2023',
      category: 'releves',
      date: '02/01/2024',
      account: 'Compte Courant',
      icon: FileText,
      size: '312 Ko',
      new: false
    },
    {
      id: 3,
      title: 'Relevé Livret A - 4ème trimestre 2023',
      category: 'releves',
      date: '05/01/2024',
      account: 'Livret A',
      icon: FileText,
      size: '128 Ko',
      new: false
    },
    {
      id: 4,
      title: 'IFU 2023 - Relevé fiscal',
      category: 'fiscaux',
      date: '15/01/2024',
      account: 'Tous comptes',
      icon: Receipt,
      size: '156 Ko',
      new: true
    },
    {
      id: 5,
      title: 'Attestation d\'intérêts 2023',
      category: 'fiscaux',
      date: '10/01/2024',
      account: 'Épargne',
      icon: Receipt,
      size: '89 Ko',
      new: false
    },
    {
      id: 6,
      title: 'Contrat Prêt Immobilier',
      category: 'contrats',
      date: '01/06/2018',
      account: 'Prêt Immobilier',
      icon: Home,
      size: '2.4 Mo',
      new: false
    },
    {
      id: 7,
      title: 'Conditions Générales Carte Visa',
      category: 'contrats',
      date: '15/03/2023',
      account: 'Carte Visa Premier',
      icon: CreditCard,
      size: '456 Ko',
      new: false
    },
    {
      id: 8,
      title: 'Tableau d\'amortissement 2024',
      category: 'contrats',
      date: '01/01/2024',
      account: 'Prêt Immobilier',
      icon: Home,
      size: '189 Ko',
      new: true
    },
    {
      id: 9,
      title: 'Relevé PEA - Janvier 2024',
      category: 'releves',
      date: '01/02/2024',
      account: 'PEA',
      icon: TrendingUp,
      size: '567 Ko',
      new: true
    },
    {
      id: 10,
      title: 'Avis d\'opéré - Achat LVMH',
      category: 'courriers',
      date: '28/01/2024',
      account: 'PEA',
      icon: TrendingUp,
      size: '45 Ko',
      new: false
    },
  ]

  // Filtrage des documents
  const filteredDocuments = documents
    .filter(doc => activeFilter === 'all' || doc.category === activeFilter)
    .filter(doc => doc.title.toLowerCase().includes(searchQuery.toLowerCase()))

  // Grouper par mois
  const groupedDocuments = filteredDocuments.reduce((groups, doc) => {
    const date = new Date(doc.date.split('/').reverse().join('-'))
    const monthKey = date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
    if (!groups[monthKey]) {
      groups[monthKey] = []
    }
    groups[monthKey].push(doc)
    return groups
  }, {})

  const newDocsCount = documents.filter(d => d.new).length

  return (
    <div className="documents-page">
      <Header title="Documents" showBack={true} onBack={() => navigate(-1)} />

      <div className="documents-content">
        {/* En-tête */}
        <div className="documents-header">
          <h2>Mes documents</h2>
          {newDocsCount > 0 && (
            <span className="new-docs-badge">{newDocsCount} nouveaux</span>
          )}
        </div>

        {/* Recherche */}
        <div className="search-documents">
          <Search size={18} />
          <input 
            type="text"
            placeholder="Rechercher un document"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filtres */}
        <div className="documents-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-chip ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Liste des documents */}
        <div className="documents-list">
          {Object.entries(groupedDocuments).map(([month, docs]) => (
            <div key={month} className="documents-group">
              <h3 className="group-month">{month}</h3>
              {docs.map((doc) => {
                const Icon = doc.icon
                return (
                  <div key={doc.id} className="document-row">
                    <div className="document-icon">
                      <Icon size={20} />
                    </div>
                    <div className="document-info">
                      <div className="document-title-row">
                        <span className="document-title">{doc.title}</span>
                        {doc.new && <span className="new-badge">Nouveau</span>}
                      </div>
                      <span className="document-meta">
                        {doc.account} • {doc.size}
                      </span>
                    </div>
                    <button className="download-btn">
                      <Download size={18} />
                    </button>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div className="no-documents">
            <FileText size={48} />
            <p>Aucun document trouvé</p>
          </div>
        )}

        {/* Actions */}
        <div className="documents-actions">
          <button className="request-doc-btn">
            <FileText size={18} />
            <span>Demander un document</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Documents
