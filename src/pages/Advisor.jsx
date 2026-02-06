import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { 
  User,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Clock,
  Star,
  MessageCircle,
  Video,
  ChevronRight,
  Check,
  Building2
} from 'lucide-react'
import './Advisor.css'

const Advisor = () => {
  const navigate = useNavigate()
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Données du conseiller
  const conseiller = {
    name: 'Marie Laurent',
    title: 'Conseillère Patrimoniale',
    agency: 'CIC Paris Opéra',
    address: '2 Boulevard des Capucines, 75009 Paris',
    phone: '01 42 66 XX XX',
    email: 'm.laurent@cic.fr',
    experience: '12 ans d\'expérience',
    specialties: ['Épargne', 'Crédit immobilier', 'Assurances', 'Investissements'],
    rating: 4.8,
    reviewCount: 124,
    availability: 'Disponible aujourd\'hui',
    photo: null // Placeholder
  }

  // Créneaux disponibles
  const availableSlots = [
    { id: 1, date: 'Aujourd\'hui', time: '14:00', type: 'Agence' },
    { id: 2, date: 'Aujourd\'hui', time: '16:30', type: 'Visio' },
    { id: 3, date: 'Demain', time: '09:00', type: 'Agence' },
    { id: 4, date: 'Demain', time: '11:00', type: 'Téléphone' },
    { id: 5, date: 'Demain', time: '14:30', type: 'Visio' },
    { id: 6, date: 'Vendredi', time: '10:00', type: 'Agence' },
  ]

  // Historique des échanges
  const recentExchanges = [
    { id: 1, type: 'call', date: '15 Jan 2026', subject: 'Simulation prêt immobilier' },
    { id: 2, type: 'meeting', date: '8 Jan 2026', subject: 'Bilan patrimonial annuel' },
    { id: 3, type: 'email', date: '2 Jan 2026', subject: 'Documents assurance habitation' },
  ]

  const handleBookSlot = (slot) => {
    setSelectedSlot(slot)
    setShowConfirmation(true)
  }

  const confirmBooking = () => {
    // Simulate booking
    setShowConfirmation(false)
    setSelectedSlot(null)
    // Show success toast or navigate
  }

  return (
    <div className="advisor-page">
      <Header title="Mon Conseiller" showBack onBack={() => navigate(-1)} />

      <div className="advisor-content">
        {/* Profil du conseiller */}
        <div className="advisor-profile-card">
          <div className="advisor-avatar-large">
            <User size={40} />
          </div>
          <div className="advisor-profile-info">
            <h1>{conseiller.name}</h1>
            <p className="advisor-title">{conseiller.title}</p>
            <div className="advisor-rating">
              <Star size={16} fill="#FFB800" color="#FFB800" />
              <span>{conseiller.rating}</span>
              <span className="rating-count">({conseiller.reviewCount} avis)</span>
            </div>
          </div>
          <div className="availability-badge">
            <span className="availability-dot"></span>
            {conseiller.availability}
          </div>
        </div>

        {/* Actions rapides */}
        <div className="advisor-quick-actions">
          <a href={`tel:${conseiller.phone.replace(/\s/g, '')}`} className="advisor-action-btn primary">
            <Phone size={20} />
            <span>Appeler</span>
          </a>
          <a href={`mailto:${conseiller.email}`} className="advisor-action-btn">
            <Mail size={20} />
            <span>Email</span>
          </a>
          <button className="advisor-action-btn">
            <MessageCircle size={20} />
            <span>Message</span>
          </button>
        </div>

        {/* Informations */}
        <div className="advisor-info-section">
          <h3>Informations</h3>
          <div className="info-list">
            <div className="info-item">
              <Building2 size={18} />
              <div className="info-content">
                <span className="info-label">Agence</span>
                <span className="info-value">{conseiller.agency}</span>
              </div>
            </div>
            <div className="info-item">
              <MapPin size={18} />
              <div className="info-content">
                <span className="info-label">Adresse</span>
                <span className="info-value">{conseiller.address}</span>
              </div>
            </div>
            <div className="info-item">
              <Phone size={18} />
              <div className="info-content">
                <span className="info-label">Téléphone</span>
                <span className="info-value">{conseiller.phone}</span>
              </div>
            </div>
            <div className="info-item">
              <Mail size={18} />
              <div className="info-content">
                <span className="info-label">Email</span>
                <span className="info-value">{conseiller.email}</span>
              </div>
            </div>
            <div className="info-item">
              <Clock size={18} />
              <div className="info-content">
                <span className="info-label">Expérience</span>
                <span className="info-value">{conseiller.experience}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Spécialités */}
        <div className="advisor-specialties">
          <h3>Spécialités</h3>
          <div className="specialty-tags">
            {conseiller.specialties.map((specialty, index) => (
              <span key={index} className="specialty-tag">{specialty}</span>
            ))}
          </div>
        </div>

        {/* Prendre RDV */}
        <div className="booking-section">
          <h3>Prendre rendez-vous</h3>
          <p className="booking-subtitle">Sélectionnez un créneau disponible</p>
          
          <div className="time-slots">
            {availableSlots.map((slot) => (
              <button 
                key={slot.id} 
                className={`time-slot ${selectedSlot?.id === slot.id ? 'selected' : ''}`}
                onClick={() => handleBookSlot(slot)}
              >
                <div className="slot-date">{slot.date}</div>
                <div className="slot-time">{slot.time}</div>
                <div className="slot-type">
                  {slot.type === 'Visio' && <Video size={14} />}
                  {slot.type === 'Téléphone' && <Phone size={14} />}
                  {slot.type === 'Agence' && <MapPin size={14} />}
                  <span>{slot.type}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Historique des échanges */}
        <div className="exchanges-section">
          <h3>Derniers échanges</h3>
          <div className="exchanges-list">
            {recentExchanges.map((exchange) => (
              <div key={exchange.id} className="exchange-item">
                <div className="exchange-icon">
                  {exchange.type === 'call' && <Phone size={16} />}
                  {exchange.type === 'meeting' && <Calendar size={16} />}
                  {exchange.type === 'email' && <Mail size={16} />}
                </div>
                <div className="exchange-info">
                  <span className="exchange-subject">{exchange.subject}</span>
                  <span className="exchange-date">{exchange.date}</span>
                </div>
                <ChevronRight size={16} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de confirmation */}
      {showConfirmation && selectedSlot && (
        <div className="booking-modal-overlay" onClick={() => setShowConfirmation(false)}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <Calendar size={32} />
            </div>
            <h3>Confirmer le rendez-vous</h3>
            <div className="modal-details">
              <p><strong>{selectedSlot.date}</strong> à <strong>{selectedSlot.time}</strong></p>
              <p className="modal-type">
                {selectedSlot.type === 'Visio' && 'En visioconférence'}
                {selectedSlot.type === 'Téléphone' && 'Par téléphone'}
                {selectedSlot.type === 'Agence' && `En agence - ${conseiller.agency}`}
              </p>
            </div>
            <div className="modal-actions">
              <button className="modal-btn secondary" onClick={() => setShowConfirmation(false)}>
                Annuler
              </button>
              <button className="modal-btn primary" onClick={confirmBooking}>
                <Check size={18} />
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Advisor
