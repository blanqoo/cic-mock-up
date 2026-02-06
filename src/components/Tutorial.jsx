import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Volume2, VolumeX, Play, Pause, SkipBack, SkipForward, ChevronLeft, ChevronRight } from 'lucide-react'
import './Tutorial.css'

// Musique de fond corporate (fichier local)
const MUSIC_URL = '/corporate-music-465917.mp3'

// ⚠️ Mettre à true pour afficher les contrôles (barre de progression, volume, croix)
const SHOW_CONTROLS = false

const Tutorial = ({ isActive, onClose }) => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [showNavBar, setShowNavBar] = useState(true)
  const [simulatedText, setSimulatedText] = useState('')
  const audioRef = useRef(null)
  const timerRef = useRef(null)
  const typeTimerRef = useRef(null)

  // Fonction pour simuler la frappe au clavier
  const simulateTyping = (text, callback) => {
    let index = 0
    setSimulatedText('')
    
    const typeChar = () => {
      if (index < text.length) {
        setSimulatedText(prev => prev + text[index])
        index++
        typeTimerRef.current = setTimeout(typeChar, 120)
      } else if (callback) {
        setTimeout(callback, 500)
      }
    }
    
    typeChar()
  }

  // Fonction pour exécuter une action sur un élément
  const executeAction = (action) => {
    if (!action) return

    setTimeout(() => {
      switch (action.type) {
        case 'focus-search':
          const searchInput = document.querySelector('.search-input')
          if (searchInput) {
            searchInput.focus()
          }
          break
        case 'type-search':
          const input = document.querySelector('.search-input')
          if (input) {
            input.focus()
            simulateTyping(action.text, () => {
              // Simuler l'événement onChange
              const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
              nativeInputValueSetter.call(input, action.text)
              input.dispatchEvent(new Event('input', { bubbles: true }))
            })
          }
          break
        case 'click-tab':
          const tabBtn = document.querySelector(`.market-tab[data-tab="${action.tab}"]`) || 
                         document.querySelectorAll('.market-tab')[action.tab === 'actions' ? 0 : action.tab === 'etf' ? 1 : 2]
          if (tabBtn) tabBtn.click()
          break
        case 'click-stock':
          // Clear search - navigation will happen via next step's page property
          const searchToClear = document.querySelector('.search-input')
          if (searchToClear) {
            const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
            nativeSetter.call(searchToClear, '')
            searchToClear.dispatchEvent(new Event('input', { bubbles: true }))
            searchToClear.blur()
          }
          setSimulatedText('')
          break
        case 'click-buy':
          const buyBtn = document.querySelector('.buy-btn')
          if (buyBtn) buyBtn.click()
          break
        case 'click-order-type':
          const orderBtns = document.querySelectorAll('.order-type-btn')
          const orderIndex = action.orderType === 'market' ? 0 : action.orderType === 'limit' ? 1 : 2
          if (orderBtns[orderIndex]) orderBtns[orderIndex].click()
          break
        case 'increment-quantity':
          let clickCount = 0
          const clickInterval = setInterval(() => {
            const plusBtn = document.querySelectorAll('.qty-btn')[1]
            if (plusBtn && clickCount < action.clicks) {
              plusBtn.click()
              clickCount++
            } else {
              clearInterval(clickInterval)
            }
          }, 400)
          break
        case 'select-quantity':
          setTimeout(() => {
            const quantityInput = document.querySelector('.order-input')
            if (quantityInput) {
              quantityInput.focus()
              const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
              nativeInputValueSetter.call(quantityInput, action.value)
              quantityInput.dispatchEvent(new Event('input', { bubbles: true }))
            }
          }, 300)
          break
        case 'confirm-order':
          setTimeout(() => {
            const confirmBtn = document.querySelector('.confirm-order-btn')
            if (confirmBtn) confirmBtn.click()
          }, 500)
          break
        case 'clear-search':
          const clearInput = document.querySelector('.search-input')
          if (clearInput) {
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
            nativeInputValueSetter.call(clearInput, '')
            clearInput.dispatchEvent(new Event('input', { bubbles: true }))
            clearInput.blur()
          }
          setSimulatedText('')
          break
        case 'close-modal':
          const closeBtn = document.querySelector('.modal-close-btn')
          if (closeBtn) closeBtn.click()
          break
        case 'click-add-funds':
          const addFundsBtn = document.querySelector('.add-funds-btn')
          if (addFundsBtn) addFundsBtn.click()
          break
        case 'highlight-funding-method':
          const methods = document.querySelectorAll('.funding-method')
          methods.forEach((m, i) => {
            m.classList.remove('tutorial-highlight')
            if (i === action.index) {
              m.classList.add('tutorial-highlight')
            }
          })
          break
        case 'close-funding-modal':
          // Remove highlights first
          const allMethods = document.querySelectorAll('.funding-method')
          allMethods.forEach(m => m.classList.remove('tutorial-highlight'))
          const fundingOverlay = document.querySelector('.funding-modal-overlay')
          if (fundingOverlay) fundingOverlay.click()
          break
        case 'highlight-account-row':
          const accountRows = document.querySelectorAll('.account-row')
          accountRows.forEach((row, i) => {
            row.classList.remove('tutorial-highlight')
            if (i === action.index) {
              row.classList.add('tutorial-highlight')
            }
          })
          break
        case 'close-and-highlight-ct':
          // Close funding modal first
          const methodsToClean = document.querySelectorAll('.funding-method')
          methodsToClean.forEach(m => m.classList.remove('tutorial-highlight'))
          const modalOverlay = document.querySelector('.funding-modal-overlay')
          if (modalOverlay) modalOverlay.click()
          // Then highlight Compte-Titres row
          setTimeout(() => {
            const ctRows = document.querySelectorAll('.account-row')
            ctRows.forEach((row, i) => {
              if (i === 1) row.classList.add('tutorial-highlight')
            })
          }, 300)
          break
        case 'remove-highlight-account':
          const allAccountRows = document.querySelectorAll('.account-row')
          allAccountRows.forEach(row => row.classList.remove('tutorial-highlight'))
          break
      }
    }, action.delay || 300)
  }

  const steps = [
    {
      id: 'welcome',
      title: 'CIC Invest',
      subtitle: 'Investissez en toute simplicité',
      page: '/',
      scrollTo: 0,
      delay: 2500,
      style: 'hero',
      section: 'Accueil'
    },
    {
      id: 'portfolio-value',
      title: '45 230,50€',
      subtitle: 'Votre portefeuille en un coup d\'œil',
      page: '/',
      scrollTo: 0,
      delay: 2500,
      style: 'highlight-value',
      section: 'Accueil'
    },
    {
      id: 'performance',
      title: 'Performances en temps réel',
      subtitle: 'Suivez l\'évolution de vos investissements',
      page: '/',
      scrollTo: 280,
      delay: 2500,
      style: 'float-right',
      section: 'Accueil'
    },
    {
      id: 'treemap',
      title: 'Répartition intelligente',
      subtitle: 'Visualisez votre portefeuille',
      page: '/',
      scrollTo: 480,
      delay: 3000,
      style: 'float-left',
      section: 'Accueil'
    },
    {
      id: 'compte-transition',
      title: 'Gérez vos comptes',
      subtitle: '',
      page: '/',
      scrollTo: 0,
      delay: 1800,
      style: 'transition',
      section: 'Compte'
    },
    {
      id: 'pea-highlight',
      title: 'Votre PEA',
      subtitle: 'Plan d\'Épargne en Actions',
      page: '/',
      scrollTo: 80,
      delay: 2500,
      style: 'float-left',
      section: 'Compte',
      action: { type: 'highlight-account-row', index: 0, delay: 300 }
    },
    {
      id: 'pea-intro',
      title: 'Votre PEA',
      subtitle: 'Découvrez votre portefeuille',
      page: '/account/pea',
      scrollTo: 0,
      delay: 2500,
      style: 'center',
      section: 'Compte',
      action: { type: 'remove-highlight-account', delay: 0 }
    },
    {
      id: 'pea-allocation',
      title: 'Répartition détaillée',
      subtitle: 'Visualisez chaque position',
      page: '/account/pea',
      scrollTo: 350,
      delay: 2500,
      style: 'float-left',
      section: 'Compte'
    },
    {
      id: 'pea-funding',
      title: 'Alimentez votre compte',
      subtitle: 'Plusieurs options disponibles',
      page: '/account/pea',
      scrollTo: 100,
      delay: 2500,
      style: 'feature',
      section: 'Compte',
      action: { type: 'click-add-funds', delay: 500 }
    },
    {
      id: 'funding-cic',
      title: 'Depuis l\'app CIC',
      subtitle: 'Transfert instantané depuis votre compte',
      page: '/account/pea',
      scrollTo: 100,
      delay: 1800,
      style: 'float-right',
      section: 'Compte',
      action: { type: 'highlight-funding-method', index: 0, delay: 200 }
    },
    {
      id: 'funding-transfer',
      title: 'Virement bancaire',
      subtitle: 'Depuis un compte externe (1-2 jours)',
      page: '/account/pea',
      scrollTo: 100,
      delay: 1800,
      style: 'float-right',
      section: 'Compte',
      action: { type: 'highlight-funding-method', index: 1, delay: 200 }
    },
    {
      id: 'funding-card',
      title: 'Carte bancaire',
      subtitle: 'Visa, Mastercard • Crédit immédiat',
      page: '/account/pea',
      scrollTo: 100,
      delay: 1800,
      style: 'float-right',
      section: 'Compte',
      action: { type: 'highlight-funding-method', index: 2, delay: 200 }
    },
    {
      id: 'compte-titres-same',
      title: 'Compte-Titres',
      subtitle: 'Même fonctionnalités pour votre Compte-Titres',
      page: '/',
      scrollTo: 80,
      delay: 2500,
      style: 'float-right',
      section: 'Compte',
      action: { type: 'close-and-highlight-ct', delay: 0 }
    },
    {
      id: 'market-transition',
      title: 'Explorez le marché',
      subtitle: '',
      page: '/',
      scrollTo: 0,
      delay: 1800,
      style: 'transition',
      section: 'Marché',
      action: { type: 'remove-highlight-account', delay: 0 }
    },
    {
      id: 'market-actions',
      title: 'Actions',
      subtitle: 'Les actions les plus échangées',
      page: '/market',
      scrollTo: 0,
      delay: 2500,
      style: 'center',
      section: 'Marché',
      action: { type: 'click-tab', tab: 'actions', delay: 300 }
    },
    {
      id: 'market-etf',
      title: 'ETF',
      subtitle: 'Investissez dans des paniers d\'actions',
      page: '/market',
      scrollTo: 0,
      delay: 2500,
      style: 'center',
      section: 'Marché',
      action: { type: 'click-tab', tab: 'etf', delay: 300 }
    },
    {
      id: 'market-watchlist',
      title: 'Watchlist',
      subtitle: 'Vos actions favorites en un clic',
      page: '/market',
      scrollTo: 0,
      delay: 2500,
      style: 'center',
      section: 'Marché',
      action: { type: 'click-tab', tab: 'watchlist', delay: 300 }
    },
    {
      id: 'search-demo',
      title: 'Recherchez une action',
      subtitle: 'Tapez le nom ou le symbole',
      page: '/market',
      scrollTo: 0,
      delay: 2000,
      style: 'float-top',
      section: 'Marché',
      action: { type: 'focus-search', delay: 500 }
    },
    {
      id: 'search-typing',
      title: 'AAPL',
      subtitle: 'Recherche en cours...',
      page: '/market',
      scrollTo: 0,
      delay: 3000,
      style: 'float-top',
      section: 'Marché',
      action: { type: 'type-search', text: 'AAPL', delay: 300 }
    },
    {
      id: 'search-select',
      title: 'Apple Inc.',
      subtitle: 'Sélectionnez l\'action',
      page: '/market',
      scrollTo: 0,
      delay: 2500,
      style: 'center',
      section: 'Marché',
      action: { type: 'click-stock', symbol: 'AAPL', delay: 1500 }
    },
    {
      id: 'stock-price',
      title: '178,50€',
      subtitle: 'Cours en temps réel',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 2500,
      style: 'highlight-value',
      section: 'Action',
      action: { type: 'clear-search', delay: 0 }
    },
    {
      id: 'stock-chart',
      title: 'Graphiques interactifs',
      subtitle: 'Analysez les tendances',
      page: '/stock/AAPL',
      scrollTo: 200,
      delay: 2500,
      style: 'float-right',
      section: 'Action'
    },
    {
      id: 'buy-action',
      title: 'Passez à l\'achat',
      subtitle: 'Cliquez sur Acheter',
      page: '/stock/AAPL',
      scrollTo: 400,
      delay: 2000,
      style: 'center',
      section: 'Action',
      action: { type: 'click-buy', delay: 800 }
    },
    {
      id: 'order-market',
      title: 'Ordre au marché',
      subtitle: 'Achat immédiat au prix actuel',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 2500,
      style: 'float-right',
      section: 'Action',
      action: { type: 'click-order-type', orderType: 'market', delay: 300 }
    },
    {
      id: 'order-limit',
      title: 'Ordre limité',
      subtitle: 'Définissez votre prix d\'achat',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 2500,
      style: 'float-right',
      section: 'Action',
      action: { type: 'click-order-type', orderType: 'limit', delay: 300 }
    },
    {
      id: 'order-recurring',
      title: 'Investissement programmé',
      subtitle: 'Automatisez vos achats mensuels',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 2500,
      style: 'float-right',
      section: 'Action',
      action: { type: 'click-order-type', orderType: 'recurring', delay: 300 }
    },
    {
      id: 'order-select-market',
      title: 'Ordre au marché',
      subtitle: 'Sélectionnons un achat immédiat',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 2000,
      style: 'center',
      section: 'Action',
      action: { type: 'click-order-type', orderType: 'market', delay: 300 }
    },
    {
      id: 'buy-quantity',
      title: 'Choisissez la quantité',
      subtitle: 'Ajoutons 5 actions',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 3500,
      style: 'center',
      section: 'Action',
      action: { type: 'increment-quantity', clicks: 4, delay: 500 }
    },
    {
      id: 'buy-confirm',
      title: 'Confirmez l\'achat',
      subtitle: '1 071€ pour 6 actions',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 2500,
      style: 'feature',
      section: 'Action',
      action: { type: 'confirm-order', delay: 1000 }
    },
    {
      id: 'buy-success',
      title: 'Achat confirmé ! ✓',
      subtitle: 'Votre ordre a été exécuté',
      page: '/stock/AAPL',
      scrollTo: 0,
      delay: 3000,
      style: 'hero',
      section: 'Action',
      action: { type: 'close-modal', delay: 2000 }
    },
    {
      id: 'end',
      title: 'CIC Invest',
      subtitle: 'L\'investissement simplifié',
      page: '/',
      scrollTo: 0,
      delay: 3500,
      style: 'hero-end',
      section: 'Fin'
    }
  ]

  // Sections uniques pour la navigation
  const sections = ['Accueil', 'Marché', 'Action', 'Compte', 'Fin']

  // Cleanup des timers de frappe
  useEffect(() => {
    return () => {
      if (typeTimerRef.current) clearTimeout(typeTimerRef.current)
    }
  }, [])

  // Initialisation de l'audio
  useEffect(() => {
    if (isActive && !audioRef.current) {
      audioRef.current = new Audio(MUSIC_URL)
      audioRef.current.loop = true
      audioRef.current.volume = 0.5
      
      // Essayer de jouer automatiquement
      audioRef.current.play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false))
    }
    
    if (!isActive && audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
      setMusicPlaying(false)
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [isActive])

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(MUSIC_URL)
      audioRef.current.loop = true
      audioRef.current.volume = 0.5
    }
    
    if (musicPlaying) {
      audioRef.current.pause()
      setMusicPlaying(false)
    } else {
      audioRef.current.play()
        .then(() => setMusicPlaying(true))
        .catch(e => console.log('Cannot play audio:', e))
    }
  }

  useEffect(() => {
    if (!isActive) {
      setCurrentStep(0)
      setIsVisible(false)
      setIsPaused(false)
      if (timerRef.current) clearTimeout(timerRef.current)
      return
    }

    const step = steps[currentStep]
    
    // Navigate to the correct page
    if (step.page && window.location.pathname !== step.page) {
      navigate(step.page)
    }

    // Scroll to position
    setTimeout(() => {
      window.scrollTo({
        top: step.scrollTo,
        behavior: 'smooth'
      })
    }, 200)

    // Show text with delay
    setTimeout(() => {
      setIsVisible(true)
    }, 400)

    // Execute action if defined
    if (step.action) {
      executeAction(step.action)
    }

    // Auto-advance to next step (only if not paused)
    if (!isPaused) {
      if (currentStep < steps.length - 1) {
        timerRef.current = setTimeout(() => {
          setIsVisible(false)
          setTimeout(() => {
            setCurrentStep(prev => prev + 1)
          }, 400)
        }, step.delay)

        return () => clearTimeout(timerRef.current)
      } else {
        // End of tutorial
        timerRef.current = setTimeout(() => {
          setIsVisible(false)
          setTimeout(() => {
            onClose()
            setCurrentStep(0)
          }, 500)
        }, step.delay)

        return () => clearTimeout(timerRef.current)
      }
    }
  }, [currentStep, isActive, isPaused, navigate, onClose])

  // Navigation functions
  const goToStep = (index) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setIsVisible(false)
    setTimeout(() => {
      setCurrentStep(index)
    }, 200)
  }

  const goToSection = (sectionName) => {
    const stepIndex = steps.findIndex(s => s.section === sectionName)
    if (stepIndex !== -1) {
      goToStep(stepIndex)
    }
  }

  const goNext = () => {
    if (currentStep < steps.length - 1) {
      goToStep(currentStep + 1)
    }
  }

  const goPrev = () => {
    if (currentStep > 0) {
      goToStep(currentStep - 1)
    }
  }

  const togglePause = () => {
    if (isPaused) {
      setIsPaused(false)
    } else {
      if (timerRef.current) clearTimeout(timerRef.current)
      setIsPaused(true)
    }
  }

  const handleSkip = () => {
    // Arrêter la musique
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setIsVisible(false)
    setTimeout(() => {
      onClose()
      setCurrentStep(0)
      navigate('/')
      window.scrollTo({ top: 0 })
    }, 300)
  }

  if (!isActive) return null

  const step = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="tutorial-overlay">
      {/* Progress bar */}
      {SHOW_CONTROLS && (
        <div className="tutorial-progress">
          <div className="tutorial-progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      )}

      {/* Control buttons */}
      {SHOW_CONTROLS && (
        <div className="tutorial-controls">
          <button className="tutorial-music-btn" onClick={toggleMusic}>
            {musicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button className="tutorial-skip" onClick={handleSkip}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Dynamic text display */}
      <div className={`tutorial-text ${step.style} ${isVisible ? 'visible' : ''}`}>
        <h2 className="tutorial-title">{step.title}</h2>
        {step.subtitle && <p className="tutorial-subtitle">{step.subtitle}</p>}
      </div>

      {/* Ambient overlay for certain steps */}
      {(step.style === 'hero' || step.style === 'hero-end' || step.style === 'transition') && (
        <div className={`tutorial-ambient ${isVisible ? 'visible' : ''}`}></div>
      )}

      {/* Navigation bar */}
      {SHOW_CONTROLS && <div className="tutorial-nav-bar">
        {/* Section buttons */}
        <div className="tutorial-sections">
          {sections.map((section, idx) => {
            const sectionStepIndex = steps.findIndex(s => s.section === section)
            const isCurrentSection = step.section === section
            return (
              <button
                key={section}
                className={`tutorial-section-btn ${isCurrentSection ? 'active' : ''}`}
                onClick={() => goToSection(section)}
              >
                {section}
              </button>
            )
          })}
        </div>

        {/* Step indicators */}
        <div className="tutorial-steps-indicator">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              className={`tutorial-step-dot ${idx === currentStep ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}
              onClick={() => goToStep(idx)}
              title={s.title}
            />
          ))}
        </div>

        {/* Playback controls */}
        <div className="tutorial-playback">
          <button className="tutorial-nav-btn" onClick={goPrev} disabled={currentStep === 0}>
            <ChevronLeft size={18} />
          </button>
          <button className="tutorial-nav-btn play-btn" onClick={togglePause}>
            {isPaused ? <Play size={18} /> : <Pause size={18} />}
          </button>
          <button className="tutorial-nav-btn" onClick={goNext} disabled={currentStep === steps.length - 1}>
            <ChevronRight size={18} />
          </button>
          <span className="tutorial-step-counter">{currentStep + 1}/{steps.length}</span>
        </div>
      </div>}
    </div>
  )
}

export default Tutorial
