import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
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
  Check,
  Star,
  Phone,
  Calendar,
  FileText,
  Euro,
  Clock,
  Users,
  AlertCircle,
  Sparkles,
  Download,
  HelpCircle
} from 'lucide-react'
import './InsuranceDetail.css'

// Base de données complète des assurances
const insuranceDatabase = {
  // HABITATION
  'hab-proprio': {
    id: 'hab-proprio',
    category: 'habitation',
    icon: Home,
    name: 'Assurance Habitation Propriétaire',
    tagline: 'Protection complète de votre logement',
    description: 'L\'assurance habitation propriétaire CIC vous offre une couverture optimale pour protéger votre bien immobilier et vos biens personnels contre tous les risques du quotidien.',
    monthlyPrices: [
      { name: 'Essentielle', price: 18.90, recommended: false },
      { name: 'Confort', price: 28.50, recommended: true },
      { name: 'Premium', price: 42.00, recommended: false },
    ],
    guarantees: [
      { name: 'Incendie & Explosion', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Dégâts des eaux', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Vol & Cambriolage', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Bris de glace', included: ['Confort', 'Premium'] },
      { name: 'Catastrophes naturelles', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Responsabilité civile', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Assistance 24/7', included: ['Confort', 'Premium'] },
      { name: 'Dommages électriques', included: ['Premium'] },
      { name: 'Jardin & Piscine', included: ['Premium'] },
      { name: 'Valeurs précieuses', included: ['Premium'] },
    ],
    highlights: [
      'Indemnisation rapide en cas de sinistre',
      'Assistance dépannage 24h/24',
      'Protection juridique incluse',
      'Rééquipement à neuf',
    ],
    faq: [
      { q: 'Que couvre l\'assurance habitation ?', a: 'Elle couvre votre logement et vos biens contre les dégâts des eaux, incendies, vols, catastrophes naturelles et votre responsabilité civile.' },
      { q: 'Puis-je personnaliser ma couverture ?', a: 'Oui, vous pouvez ajouter des options comme la protection des objets de valeur, la couverture piscine/jardin ou l\'assistance renforcée.' },
      { q: 'Comment déclarer un sinistre ?', a: 'Vous pouvez déclarer un sinistre directement depuis l\'application CIC, par téléphone ou en agence sous 5 jours ouvrés.' },
    ],
  },
  'hab-locataire': {
    id: 'hab-locataire',
    category: 'habitation',
    icon: Home,
    name: 'Assurance Habitation Locataire',
    tagline: 'Multirisque locataire obligatoire',
    description: 'Protégez votre logement en location et vos biens personnels avec notre assurance multirisque habitation spécialement conçue pour les locataires.',
    monthlyPrices: [
      { name: 'Essentielle', price: 12.50, recommended: false },
      { name: 'Confort', price: 19.90, recommended: true },
      { name: 'Premium', price: 29.00, recommended: false },
    ],
    guarantees: [
      { name: 'Risques locatifs', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Incendie & Explosion', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Dégâts des eaux', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Vol & Cambriolage', included: ['Confort', 'Premium'] },
      { name: 'Responsabilité civile', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Bris de glace', included: ['Confort', 'Premium'] },
      { name: 'Assistance 24/7', included: ['Confort', 'Premium'] },
      { name: 'Rééquipement à neuf', included: ['Premium'] },
      { name: 'Objets nomades', included: ['Premium'] },
    ],
    highlights: [
      'Attestation immédiate pour votre bailleur',
      'Couverture dès le 1er jour',
      'Responsabilité civile étendue',
      'Assistance serrurerie incluse',
    ],
    faq: [
      { q: 'L\'assurance habitation est-elle obligatoire pour un locataire ?', a: 'Oui, tout locataire doit obligatoirement souscrire une assurance couvrant au minimum les risques locatifs.' },
      { q: 'Comment obtenir mon attestation ?', a: 'Votre attestation est disponible immédiatement après souscription dans l\'espace documents de l\'application.' },
      { q: 'Mes colocataires sont-ils couverts ?', a: 'Chaque colocataire doit avoir sa propre assurance. Nous proposons des formules adaptées à la colocation.' },
    ],
  },
  'hab-pno': {
    id: 'hab-pno',
    category: 'habitation',
    icon: Home,
    name: 'Propriétaire Non Occupant (PNO)',
    tagline: 'Pour vos biens mis en location',
    description: 'Protégez votre investissement locatif avec l\'assurance PNO CIC. Une couverture essentielle pour les propriétaires bailleurs.',
    monthlyPrices: [
      { name: 'Essentielle', price: 8.90, recommended: false },
      { name: 'Confort', price: 14.50, recommended: true },
      { name: 'Premium', price: 22.00, recommended: false },
    ],
    guarantees: [
      { name: 'Responsabilité civile propriétaire', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Recours des locataires', included: ['Essentielle', 'Confort', 'Premium'] },
      { name: 'Dégâts des eaux', included: ['Confort', 'Premium'] },
      { name: 'Incendie', included: ['Confort', 'Premium'] },
      { name: 'Vacance locative', included: ['Premium'] },
      { name: 'Loyers impayés', included: ['Premium'] },
      { name: 'Protection juridique', included: ['Premium'] },
    ],
    highlights: [
      'Indispensable pour tout propriétaire bailleur',
      'Complète l\'assurance du locataire',
      'Protection contre les recours',
      'Option loyers impayés disponible',
    ],
    faq: [
      { q: 'L\'assurance PNO est-elle obligatoire ?', a: 'Elle n\'est pas légalement obligatoire mais fortement recommandée pour protéger votre patrimoine immobilier.' },
      { q: 'Que se passe-t-il si mon locataire n\'est pas assuré ?', a: 'L\'assurance PNO prend le relais et vous protège contre les dommages au bien.' },
    ],
  },

  // AUTO & MOTO
  'auto-tiers': {
    id: 'auto-tiers',
    category: 'auto',
    icon: Car,
    name: 'Assurance Auto Tiers',
    tagline: 'Responsabilité civile obligatoire',
    description: 'La formule essentielle pour rouler en toute légalité. L\'assurance au tiers couvre les dommages que vous pourriez causer à autrui.',
    monthlyPrices: [
      { name: 'Tiers simple', price: 25.00, recommended: false },
      { name: 'Tiers étendu', price: 35.00, recommended: true },
      { name: 'Tiers +', price: 42.00, recommended: false },
    ],
    guarantees: [
      { name: 'Responsabilité civile', included: ['Tiers simple', 'Tiers étendu', 'Tiers +'] },
      { name: 'Défense pénale', included: ['Tiers simple', 'Tiers étendu', 'Tiers +'] },
      { name: 'Bris de glace', included: ['Tiers étendu', 'Tiers +'] },
      { name: 'Vol & Incendie', included: ['Tiers +'] },
      { name: 'Catastrophes naturelles', included: ['Tiers étendu', 'Tiers +'] },
      { name: 'Assistance 0km', included: ['Tiers +'] },
      { name: 'Protection du conducteur', included: ['Tiers étendu', 'Tiers +'] },
    ],
    highlights: [
      'Formule économique',
      'Carte verte immédiate',
      'Idéal pour véhicules anciens',
      'Bonus conservé',
    ],
    faq: [
      { q: 'Que couvre l\'assurance au tiers ?', a: 'Elle couvre uniquement les dommages corporels et matériels que vous causez à autrui. Votre véhicule n\'est pas couvert.' },
      { q: 'Pour quel type de véhicule est-elle adaptée ?', a: 'Elle convient aux véhicules de plus de 5 ans ou de faible valeur, ainsi qu\'aux petits rouleurs.' },
    ],
  },
  'auto-tous-risques': {
    id: 'auto-tous-risques',
    category: 'auto',
    icon: Car,
    name: 'Assurance Auto Tous Risques',
    tagline: 'Couverture maximale pour votre véhicule',
    description: 'La protection la plus complète pour votre véhicule. Tous risques CIC vous couvre même en cas d\'accident responsable.',
    monthlyPrices: [
      { name: 'Tous Risques', price: 52.00, recommended: false },
      { name: 'Tous Risques +', price: 68.00, recommended: true },
      { name: 'Tous Risques Premium', price: 89.00, recommended: false },
    ],
    guarantees: [
      { name: 'Responsabilité civile', included: ['Tous Risques', 'Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Dommages tous accidents', included: ['Tous Risques', 'Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Vol & Incendie', included: ['Tous Risques', 'Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Bris de glace', included: ['Tous Risques', 'Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Catastrophes naturelles', included: ['Tous Risques', 'Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Protection du conducteur', included: ['Tous Risques', 'Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Assistance 0km', included: ['Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Véhicule de remplacement', included: ['Tous Risques +', 'Tous Risques Premium'] },
      { name: 'Valeur à neuf 24 mois', included: ['Tous Risques Premium'] },
      { name: 'Équipements & Accessoires', included: ['Tous Risques Premium'] },
      { name: 'Contenu du véhicule', included: ['Tous Risques Premium'] },
    ],
    highlights: [
      'Couverture complète même responsable',
      'Assistance dépannage 0km',
      'Véhicule de remplacement',
      'Indemnisation valeur à neuf',
    ],
    faq: [
      { q: 'Qu\'est-ce que la garantie dommages tous accidents ?', a: 'Elle couvre les dommages à votre véhicule même si vous êtes responsable de l\'accident ou si le tiers n\'est pas identifié.' },
      { q: 'La valeur à neuf, comment ça marche ?', a: 'En cas de vol ou destruction totale dans les 24 premiers mois, votre véhicule est remboursé à sa valeur d\'achat.' },
    ],
  },
  'moto': {
    id: 'moto',
    category: 'auto',
    icon: Car,
    name: 'Assurance Moto & Scooter',
    tagline: 'Assurance deux-roues complète',
    description: 'Une protection sur-mesure pour tous les deux-roues : motos, scooters, 125cc. Roulez l\'esprit libre avec CIC.',
    monthlyPrices: [
      { name: 'Tiers', price: 18.00, recommended: false },
      { name: 'Intermédiaire', price: 32.00, recommended: true },
      { name: 'Tous Risques', price: 55.00, recommended: false },
    ],
    guarantees: [
      { name: 'Responsabilité civile', included: ['Tiers', 'Intermédiaire', 'Tous Risques'] },
      { name: 'Défense pénale', included: ['Tiers', 'Intermédiaire', 'Tous Risques'] },
      { name: 'Vol & Incendie', included: ['Intermédiaire', 'Tous Risques'] },
      { name: 'Équipements pilote', included: ['Intermédiaire', 'Tous Risques'] },
      { name: 'Dommages tous accidents', included: ['Tous Risques'] },
      { name: 'Protection du conducteur', included: ['Intermédiaire', 'Tous Risques'] },
      { name: 'Accessoires & Customisation', included: ['Tous Risques'] },
      { name: 'Assistance 0km', included: ['Tous Risques'] },
    ],
    highlights: [
      'Équipements pilote couverts',
      'Remisage hivernal possible',
      'Bonus auto transférable',
      'Assistance rapatriement',
    ],
    faq: [
      { q: 'Mon équipement moto est-il couvert ?', a: 'Oui, casque, blouson, gants et bottes sont couverts jusqu\'à 1500€ selon la formule choisie.' },
      { q: 'Puis-je suspendre mon contrat l\'hiver ?', a: 'Oui, nous proposons une option remisage pour suspendre partiellement votre contrat pendant l\'hiver.' },
    ],
  },

  // SANTÉ
  'sante-solo': {
    id: 'sante-solo',
    category: 'sante',
    icon: Heart,
    name: 'Complémentaire Santé Individuelle',
    tagline: 'Complémentaire santé personnalisée',
    description: 'Une couverture santé adaptée à vos besoins et votre budget. Complétez efficacement les remboursements de la Sécurité sociale.',
    monthlyPrices: [
      { name: 'Essentielle', price: 45.00, recommended: false },
      { name: 'Équilibre', price: 65.00, recommended: true },
      { name: 'Optimale', price: 95.00, recommended: false },
    ],
    guarantees: [
      { name: 'Hospitalisation', included: ['Essentielle', 'Équilibre', 'Optimale'] },
      { name: 'Soins courants', included: ['Essentielle', 'Équilibre', 'Optimale'] },
      { name: 'Pharmacie', included: ['Essentielle', 'Équilibre', 'Optimale'] },
      { name: 'Optique (100€/an)', included: ['Essentielle'] },
      { name: 'Optique (200€/an)', included: ['Équilibre'] },
      { name: 'Optique (400€/an)', included: ['Optimale'] },
      { name: 'Dentaire (125%)', included: ['Essentielle'] },
      { name: 'Dentaire (200%)', included: ['Équilibre'] },
      { name: 'Dentaire (300%)', included: ['Optimale'] },
      { name: 'Médecines douces', included: ['Équilibre', 'Optimale'] },
      { name: 'Téléconsultation illimitée', included: ['Optimale'] },
    ],
    highlights: [
      'Tiers payant généralisé',
      'Réseau de soins partenaires',
      'Remboursement sous 48h',
      'Application santé dédiée',
    ],
    faq: [
      { q: 'Quel délai de carence ?', a: 'Aucun délai de carence pour les soins courants. 3 mois pour l\'optique et le dentaire prothétique.' },
      { q: 'Comment fonctionne le tiers payant ?', a: 'Avec votre carte de tiers payant, vous n\'avancez pas les frais chez les professionnels partenaires.' },
    ],
  },
  'sante-famille': {
    id: 'sante-famille',
    category: 'sante',
    icon: Heart,
    name: 'Complémentaire Santé Famille',
    tagline: 'Couverture santé pour toute la famille',
    description: 'Protégez toute votre famille avec une seule mutuelle. Des garanties adaptées aux besoins de chacun, des enfants aux parents.',
    monthlyPrices: [
      { name: 'Famille Essentielle', price: 89.00, recommended: false },
      { name: 'Famille Équilibre', price: 135.00, recommended: true },
      { name: 'Famille Premium', price: 195.00, recommended: false },
    ],
    guarantees: [
      { name: 'Hospitalisation famille', included: ['Famille Essentielle', 'Famille Équilibre', 'Famille Premium'] },
      { name: 'Soins courants', included: ['Famille Essentielle', 'Famille Équilibre', 'Famille Premium'] },
      { name: 'Optique adultes & enfants', included: ['Famille Essentielle', 'Famille Équilibre', 'Famille Premium'] },
      { name: 'Dentaire & Orthodontie', included: ['Famille Équilibre', 'Famille Premium'] },
      { name: 'Pédiatrie renforcée', included: ['Famille Équilibre', 'Famille Premium'] },
      { name: 'Chambre individuelle', included: ['Famille Premium'] },
      { name: 'Médecines douces famille', included: ['Famille Premium'] },
      { name: 'Aide à domicile enfants', included: ['Famille Premium'] },
    ],
    highlights: [
      'Tarif dégressif par enfant',
      'Orthodontie enfants incluse',
      'Vaccins pris en charge',
      'Garde d\'enfants en cas d\'hospitalisation',
    ],
    faq: [
      { q: 'À partir de quel âge un enfant peut-il être couvert ?', a: 'Les enfants sont couverts dès la naissance et jusqu\'à 25 ans s\'ils sont étudiants ou rattachés fiscalement.' },
      { q: 'Comment fonctionne le tarif famille ?', a: 'Le 1er adulte paie plein tarif, le 2ème -20%, les enfants -50%. Gratuit à partir du 3ème enfant.' },
    ],
  },
  'sante-senior': {
    id: 'sante-senior',
    category: 'sante',
    icon: Heart,
    name: 'Complémentaire Santé Senior',
    tagline: 'Adaptée aux besoins des plus de 55 ans',
    description: 'Une mutuelle conçue pour les seniors avec des garanties renforcées sur l\'hospitalisation, l\'optique et les soins dentaires.',
    monthlyPrices: [
      { name: 'Sérénité', price: 75.00, recommended: false },
      { name: 'Sérénité +', price: 110.00, recommended: true },
      { name: 'Sérénité Premium', price: 155.00, recommended: false },
    ],
    guarantees: [
      { name: 'Hospitalisation (chambre seule)', included: ['Sérénité', 'Sérénité +', 'Sérénité Premium'] },
      { name: 'Optique progressive', included: ['Sérénité', 'Sérénité +', 'Sérénité Premium'] },
      { name: 'Prothèses dentaires', included: ['Sérénité', 'Sérénité +', 'Sérénité Premium'] },
      { name: 'Audioprothèses', included: ['Sérénité +', 'Sérénité Premium'] },
      { name: 'Cures thermales', included: ['Sérénité +', 'Sérénité Premium'] },
      { name: 'Aide à domicile', included: ['Sérénité Premium'] },
      { name: 'Médecines douces', included: ['Sérénité Premium'] },
      { name: 'Assistance dépendance', included: ['Sérénité Premium'] },
    ],
    highlights: [
      'Pas de questionnaire médical',
      'Garantie viagère',
      'Audioprothèses bien remboursées',
      'Assistance et services inclus',
    ],
    faq: [
      { q: 'Y a-t-il une limite d\'âge pour souscrire ?', a: 'Non, vous pouvez souscrire à tout âge. La garantie est viagère, elle vous accompagne toute la vie.' },
      { q: 'Les prothèses auditives sont-elles bien remboursées ?', a: 'Oui, nous remboursons jusqu\'à 100% du reste à charge sur les appareils auditifs classe I et II.' },
    ],
  },

  // PRÉVOYANCE
  'prevoyance-deces': {
    id: 'prevoyance-deces',
    category: 'prevoyance',
    icon: Umbrella,
    name: 'Assurance Capital Décès',
    tagline: 'Protection financière de vos proches',
    description: 'Garantissez un capital à vos proches en cas de décès. Une protection essentielle pour leur sécurité financière.',
    monthlyPrices: [
      { name: 'Capital 50 000€', price: 15.00, recommended: false },
      { name: 'Capital 100 000€', price: 25.00, recommended: true },
      { name: 'Capital 200 000€', price: 42.00, recommended: false },
    ],
    guarantees: [
      { name: 'Capital décès toutes causes', included: ['Capital 50 000€', 'Capital 100 000€', 'Capital 200 000€'] },
      { name: 'Doublement accident', included: ['Capital 100 000€', 'Capital 200 000€'] },
      { name: 'Frais d\'obsèques (3000€)', included: ['Capital 50 000€', 'Capital 100 000€', 'Capital 200 000€'] },
      { name: 'Rente éducation', included: ['Capital 200 000€'] },
      { name: 'Assistance famille', included: ['Capital 100 000€', 'Capital 200 000€'] },
    ],
    highlights: [
      'Capital versé sous 48h',
      'Bénéficiaires au choix',
      'Tarif garanti à vie',
      'Exonération fiscale',
    ],
    faq: [
      { q: 'Comment choisir mes bénéficiaires ?', a: 'Vous désignez librement vos bénéficiaires. La clause peut être modifiée à tout moment.' },
      { q: 'Le capital est-il imposable ?', a: 'Non, le capital décès est exonéré de droits de succession dans la limite de 152 500€ par bénéficiaire.' },
    ],
  },
  'prevoyance-famille': {
    id: 'prevoyance-famille',
    category: 'prevoyance',
    icon: Umbrella,
    name: 'Prévoyance Familiale',
    tagline: 'Rente et capital pour votre famille',
    description: 'Une protection complète pour votre famille : capital décès, rente au conjoint, rente éducation pour les enfants.',
    monthlyPrices: [
      { name: 'Essentielle', price: 24.50, recommended: false },
      { name: 'Protectrice', price: 39.00, recommended: true },
      { name: 'Intégrale', price: 59.00, recommended: false },
    ],
    guarantees: [
      { name: 'Capital décès', included: ['Essentielle', 'Protectrice', 'Intégrale'] },
      { name: 'Rente conjoint', included: ['Essentielle', 'Protectrice', 'Intégrale'] },
      { name: 'Rente éducation enfants', included: ['Protectrice', 'Intégrale'] },
      { name: 'Capital invalidité', included: ['Protectrice', 'Intégrale'] },
      { name: 'Doublement accident', included: ['Intégrale'] },
      { name: 'Assistance scolaire', included: ['Intégrale'] },
      { name: 'Aide au maintien à domicile', included: ['Intégrale'] },
    ],
    highlights: [
      'Rente indexée sur l\'inflation',
      'Protection invalidité incluse',
      'Soutien scolaire pour les enfants',
      'Accompagnement personnalisé',
    ],
    faq: [
      { q: 'Jusqu\'à quel âge mes enfants perçoivent-ils la rente ?', a: 'La rente éducation est versée jusqu\'aux 25 ans de l\'enfant s\'il poursuit des études.' },
      { q: 'La rente conjoint est-elle à vie ?', a: 'Oui, la rente est versée au conjoint jusqu\'à son décès ou jusqu\'à la retraite selon l\'option choisie.' },
    ],
  },
  'prevoyance-accident': {
    id: 'prevoyance-accident',
    category: 'prevoyance',
    icon: Umbrella,
    name: 'Garantie Accidents de la Vie',
    tagline: 'Indemnisation en cas d\'accident',
    description: 'Protégez-vous et votre famille contre les conséquences des accidents de la vie quotidienne : domestiques, sportifs, médicaux...',
    monthlyPrices: [
      { name: 'Individuelle', price: 9.90, recommended: false },
      { name: 'Famille', price: 14.90, recommended: true },
      { name: 'Famille +', price: 22.00, recommended: false },
    ],
    guarantees: [
      { name: 'Accidents domestiques', included: ['Individuelle', 'Famille', 'Famille +'] },
      { name: 'Accidents de loisirs', included: ['Individuelle', 'Famille', 'Famille +'] },
      { name: 'Accidents médicaux', included: ['Individuelle', 'Famille', 'Famille +'] },
      { name: 'Catastrophes naturelles', included: ['Famille', 'Famille +'] },
      { name: 'Agressions', included: ['Famille', 'Famille +'] },
      { name: 'Préjudices esthétiques', included: ['Famille +'] },
      { name: 'Préjudices d\'agrément', included: ['Famille +'] },
      { name: 'Assistance renforcée', included: ['Famille +'] },
    ],
    highlights: [
      'Indemnisation dès 5% d\'invalidité',
      'Capital jusqu\'à 1 million €',
      'Assistance immédiate',
      'Sports couverts',
    ],
    faq: [
      { q: 'Les accidents de sport sont-ils couverts ?', a: 'Oui, les sports amateurs et de loisirs sont couverts. Les compétitions nécessitent une option.' },
      { q: 'Quel est le seuil d\'indemnisation ?', a: 'L\'indemnisation intervient dès 5% d\'invalidité permanente (10% pour certains contrats basiques).' },
    ],
  },
  'emprunteur': {
    id: 'emprunteur',
    category: 'prevoyance',
    icon: Umbrella,
    name: 'Assurance Emprunteur',
    tagline: 'Sécurisez votre prêt immobilier',
    description: 'Protégez votre crédit et votre famille avec notre assurance emprunteur. Garanties décès, invalidité et perte d\'emploi.',
    monthlyPrices: [
      { name: 'Standard', price: 35.00, recommended: false },
      { name: 'Confort', price: 52.00, recommended: true },
      { name: 'Premium', price: 75.00, recommended: false },
    ],
    guarantees: [
      { name: 'Décès', included: ['Standard', 'Confort', 'Premium'] },
      { name: 'PTIA (Invalidité totale)', included: ['Standard', 'Confort', 'Premium'] },
      { name: 'IPT (Invalidité permanente)', included: ['Standard', 'Confort', 'Premium'] },
      { name: 'ITT (Incapacité temporaire)', included: ['Confort', 'Premium'] },
      { name: 'Perte d\'emploi', included: ['Premium'] },
      { name: 'Maladies non objectivables', included: ['Premium'] },
      { name: 'Sports à risques', included: ['Premium'] },
    ],
    highlights: [
      'Économisez jusqu\'à 50% vs banque',
      'Délégation d\'assurance',
      'Changement possible à tout moment',
      'Équivalence de garanties',
    ],
    faq: [
      { q: 'Puis-je changer d\'assurance emprunteur ?', a: 'Oui, grâce à la loi Lemoine, vous pouvez changer à tout moment sans frais et sans attendre la date anniversaire.' },
      { q: 'Quelles économies puis-je réaliser ?', a: 'En moyenne, nos clients économisent 40 à 50% par rapport à l\'assurance groupe de leur banque.' },
    ],
  },

  // LOISIRS
  'mobile': {
    id: 'mobile',
    category: 'loisirs',
    icon: Smartphone,
    name: 'Assurance Appareils Mobiles',
    tagline: 'Protection smartphone et tablette',
    description: 'Protégez vos appareils électroniques contre la casse, le vol et l\'oxydation. Remplacement rapide garanti.',
    monthlyPrices: [
      { name: '1 appareil', price: 9.90, recommended: false },
      { name: '3 appareils', price: 14.90, recommended: true },
      { name: 'Famille (illimité)', price: 24.90, recommended: false },
    ],
    guarantees: [
      { name: 'Casse accidentelle', included: ['1 appareil', '3 appareils', 'Famille (illimité)'] },
      { name: 'Vol avec agression', included: ['1 appareil', '3 appareils', 'Famille (illimité)'] },
      { name: 'Oxydation', included: ['1 appareil', '3 appareils', 'Famille (illimité)'] },
      { name: 'Vol à la tire', included: ['3 appareils', 'Famille (illimité)'] },
      { name: 'Accessoires', included: ['Famille (illimité)'] },
      { name: 'Données perdues', included: ['Famille (illimité)'] },
    ],
    highlights: [
      'Remplacement sous 24h',
      'Valeur à neuf 24 mois',
      'Appareils reconditionnés acceptés',
      '2 sinistres/an/appareil',
    ],
    faq: [
      { q: 'Mon téléphone reconditionné est-il couvert ?', a: 'Oui, les appareils reconditionnés de moins de 3 ans sont couverts à leur valeur de rachat.' },
      { q: 'Que faire en cas de vol ?', a: 'Déposez plainte sous 48h, puis déclarez le sinistre dans l\'app. Le remplacement intervient sous 24-48h.' },
    ],
  },
  'voyage': {
    id: 'voyage',
    category: 'loisirs',
    icon: Plane,
    name: 'Assurance Voyage',
    tagline: 'Voyagez l\'esprit tranquille',
    description: 'Une couverture complète pour vos voyages : annulation, rapatriement, frais médicaux à l\'étranger, bagages.',
    monthlyPrices: [
      { name: 'Voyage Zen', price: 4.90, recommended: false },
      { name: 'Voyage Confort', price: 9.90, recommended: true },
      { name: 'Voyage Premium', price: 18.90, recommended: false },
    ],
    guarantees: [
      { name: 'Annulation voyage', included: ['Voyage Zen', 'Voyage Confort', 'Voyage Premium'] },
      { name: 'Frais médicaux (50 000€)', included: ['Voyage Zen'] },
      { name: 'Frais médicaux (150 000€)', included: ['Voyage Confort'] },
      { name: 'Frais médicaux (300 000€)', included: ['Voyage Premium'] },
      { name: 'Rapatriement', included: ['Voyage Zen', 'Voyage Confort', 'Voyage Premium'] },
      { name: 'Bagages', included: ['Voyage Confort', 'Voyage Premium'] },
      { name: 'Retard avion', included: ['Voyage Confort', 'Voyage Premium'] },
      { name: 'Responsabilité civile étranger', included: ['Voyage Premium'] },
      { name: 'Sports d\'aventure', included: ['Voyage Premium'] },
    ],
    highlights: [
      'Couverture mondiale',
      'Assistance 24/7 multilingue',
      'Avance de frais médicaux',
      'App avec carte assistance',
    ],
    faq: [
      { q: 'À partir de quand suis-je couvert ?', a: 'La garantie annulation démarre dès la souscription. Les autres garanties au départ du voyage.' },
      { q: 'Les États-Unis sont-ils couverts ?', a: 'Oui, avec des plafonds de frais médicaux adaptés aux coûts locaux (jusqu\'à 300 000€).' },
    ],
  },
  'ski': {
    id: 'ski',
    category: 'loisirs',
    icon: Plane,
    name: 'Assurance Ski & Montagne',
    tagline: 'Couverture sports d\'hiver',
    description: 'Skiez en toute sérénité avec notre assurance dédiée : secours sur piste, forfait perdu, matériel de ski.',
    monthlyPrices: [
      { name: 'Journée', price: 3.50, recommended: false },
      { name: 'Semaine', price: 12.00, recommended: true },
      { name: 'Saison', price: 35.00, recommended: false },
    ],
    guarantees: [
      { name: 'Secours sur piste', included: ['Journée', 'Semaine', 'Saison'] },
      { name: 'Frais médicaux', included: ['Journée', 'Semaine', 'Saison'] },
      { name: 'Forfait ski non utilisé', included: ['Semaine', 'Saison'] },
      { name: 'Matériel de ski', included: ['Semaine', 'Saison'] },
      { name: 'Vol de matériel', included: ['Saison'] },
      { name: 'Cours de ski perdus', included: ['Saison'] },
      { name: 'Hébergement prolongé', included: ['Saison'] },
    ],
    highlights: [
      'Secours héliportés couverts',
      'Matériel loué ou personnel',
      'Valable dans toute l\'Europe',
      'Souscription instantanée',
    ],
    faq: [
      { q: 'Les secours héliportés sont-ils pris en charge ?', a: 'Oui, l\'évacuation par hélicoptère est couverte jusqu\'à 15 000€.' },
      { q: 'Le hors-piste est-il couvert ?', a: 'Le hors-piste balisé est couvert. Le hors-piste non balisé nécessite l\'option "Free ride".' },
    ],
  },
  'animaux': {
    id: 'animaux',
    category: 'loisirs',
    icon: Heart,
    name: 'Assurance Santé Animaux',
    tagline: 'Frais vétérinaires de vos compagnons',
    description: 'Protégez la santé de votre chien ou chat. Remboursement des frais vétérinaires : consultations, chirurgies, médicaments.',
    monthlyPrices: [
      { name: 'Essentielle', price: 19.90, recommended: false },
      { name: 'Confort', price: 32.00, recommended: true },
      { name: 'Intégrale', price: 49.00, recommended: false },
    ],
    guarantees: [
      { name: 'Accident', included: ['Essentielle', 'Confort', 'Intégrale'] },
      { name: 'Maladie', included: ['Essentielle', 'Confort', 'Intégrale'] },
      { name: 'Chirurgie', included: ['Essentielle', 'Confort', 'Intégrale'] },
      { name: 'Vaccins & Prévention', included: ['Confort', 'Intégrale'] },
      { name: 'Stérilisation', included: ['Confort', 'Intégrale'] },
      { name: 'Détartrage', included: ['Intégrale'] },
      { name: 'Médecines douces', included: ['Intégrale'] },
      { name: 'Obsèques', included: ['Intégrale'] },
    ],
    highlights: [
      'Aucune limite de consultations',
      'Libre choix du vétérinaire',
      'Remboursement sous 48h',
      'Pas d\'augmentation avec l\'âge',
    ],
    faq: [
      { q: 'Y a-t-il une limite d\'âge pour assurer mon animal ?', a: 'Souscription possible de 3 mois à 8 ans. Ensuite, garantie viagère.' },
      { q: 'Les maladies héréditaires sont-elles couvertes ?', a: 'Oui, après un délai de carence de 6 mois, les maladies héréditaires sont prises en charge.' },
    ],
  },
}

const InsuranceDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedPlan, setSelectedPlan] = useState(1) // Index of recommended plan
  const [showFaq, setShowFaq] = useState(null)

  const insurance = insuranceDatabase[id]

  if (!insurance) {
    return (
      <div className="insurance-detail-page">
        <Header title="Assurance" showBack onBack={() => navigate(-1)} />
        <div className="insurance-not-found">
          <AlertCircle size={48} />
          <h2>Assurance non trouvée</h2>
          <p>Cette assurance n'existe pas ou n'est plus disponible.</p>
          <button onClick={() => navigate('/insurance')}>Retour aux assurances</button>
        </div>
      </div>
    )
  }

  const Icon = insurance.icon
  const selectedPrice = insurance.monthlyPrices[selectedPlan]

  return (
    <div className="insurance-detail-page">
      <Header title="Assurances" showBack onBack={() => navigate(-1)} />

      <div className="insurance-detail-content">
        {/* Hero Section */}
        <div className="insurance-hero">
          <div className="insurance-hero-icon">
            <Icon size={32} />
          </div>
          <h1>{insurance.name}</h1>
          <p className="insurance-tagline">{insurance.tagline}</p>
        </div>

        {/* Description */}
        <div className="insurance-description">
          <p>{insurance.description}</p>
        </div>

        {/* Plan Selection */}
        <div className="plan-selection">
          <h3>Choisissez votre formule</h3>
          <div className="plan-cards">
            {insurance.monthlyPrices.map((plan, index) => (
              <div 
                key={plan.name}
                className={`plan-card ${selectedPlan === index ? 'selected' : ''} ${plan.recommended ? 'recommended' : ''}`}
                onClick={() => setSelectedPlan(index)}
              >
                {plan.recommended && (
                  <div className="recommended-badge">
                    <Star size={12} />
                    Populaire
                  </div>
                )}
                <span className="plan-name">{plan.name}</span>
                <div className="plan-price">
                  <span className="price-amount">{plan.price.toFixed(2)}€</span>
                  <span className="price-period">/mois</span>
                </div>
                {selectedPlan === index && (
                  <div className="plan-check">
                    <Check size={16} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Guarantees */}
        <div className="guarantees-section">
          <h3>Garanties incluses</h3>
          <div className="guarantees-list">
            {insurance.guarantees.map((guarantee, index) => {
              const isIncluded = guarantee.included.includes(selectedPrice.name)
              return (
                <div key={index} className={`guarantee-item ${isIncluded ? 'included' : 'not-included'}`}>
                  {isIncluded ? (
                    <Check size={18} className="guarantee-check" />
                  ) : (
                    <div className="guarantee-x">—</div>
                  )}
                  <span>{guarantee.name}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Highlights */}
        <div className="highlights-section">
          <h3>Les + CIC</h3>
          <div className="highlights-grid">
            {insurance.highlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <Sparkles size={16} />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <h3>Questions fréquentes</h3>
          <div className="faq-list">
            {insurance.faq.map((item, index) => (
              <div 
                key={index} 
                className={`faq-item ${showFaq === index ? 'open' : ''}`}
                onClick={() => setShowFaq(showFaq === index ? null : index)}
              >
                <div className="faq-question">
                  <HelpCircle size={18} />
                  <span>{item.q}</span>
                  <ChevronRight size={18} className="faq-chevron" />
                </div>
                {showFaq === index && (
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Documents */}
        <div className="documents-section">
          <h3>Documents</h3>
          <div className="document-links">
            <button className="document-link">
              <FileText size={18} />
              <span>Conditions générales</span>
              <Download size={16} />
            </button>
            <button className="document-link">
              <FileText size={18} />
              <span>Notice d'information</span>
              <Download size={16} />
            </button>
            <button className="document-link">
              <FileText size={18} />
              <span>Fiche IPID</span>
              <Download size={16} />
            </button>
          </div>
        </div>

        {/* Contact */}
        <div className="contact-section">
          <p>Des questions ? Contactez un conseiller</p>
          <div className="contact-buttons">
            <button className="contact-btn" onClick={() => navigate('/advisor')}>
              <Phone size={18} />
              Appeler
            </button>
            <button className="contact-btn" onClick={() => navigate('/advisor')}>
              <Calendar size={18} />
              Prendre RDV
            </button>
          </div>
        </div>
      </div>

      {/* Bouton flottant Souscrire */}
      <div className="floating-subscribe-container">
        <div className="floating-price">
          <span className="floating-price-label">À partir de</span>
          <span className="floating-price-value">{selectedPrice.price.toFixed(2)}€<span>/mois</span></span>
        </div>
        <button className="floating-subscribe-btn">
          Souscrire maintenant
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}

export default InsuranceDetail
