# CIC Invest - Application d'investissement

Maquette web responsive d'une application mobile d'investissement pour la CIC, conçue pour s'adapter parfaitement en vue mobile et ressembler à une application native.

## 🎨 Caractéristiques

- **Design responsive** : S'adapte automatiquement en vue mobile (mobile-first)
- **Identité visuelle CIC** : Utilise les couleurs et le style de la CIC (bleu #003366, rouge #E60012)
- **Interface moderne** : Design professionnel inspiré des meilleures apps d'investissement (Trading 212, etc.)
- **Fonctionnalités complètes** :
  - Dashboard avec vue d'ensemble du portfolio
  - Marché avec liste des actions et filtres
  - Portfolio détaillé avec graphiques et allocation
  - Recherche d'actions avec tendances
  - Détails d'actions avec graphiques et statistiques

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## 📱 Utilisation

Pour tester en vue mobile :
1. Ouvrez l'application dans votre navigateur
2. Ouvrez les outils de développement (F12)
3. Activez le mode responsive (Ctrl+Shift+M)
4. Sélectionnez un appareil mobile (iPhone, Samsung, etc.)

L'application est optimisée pour une largeur maximale de 414px (iPhone) et s'affiche centrée sur les écrans plus larges.

## 🎯 Pages disponibles

- **Dashboard** (`/`) : Vue d'ensemble avec portfolio, graphiques et activité récente
- **Marché** (`/market`) : Liste des actions avec filtres (Tous, Gagnants, Perdants)
- **Portfolio** (`/portfolio`) : Détails du portfolio avec graphiques et allocation
- **Recherche** (`/search`) : Recherche d'actions et catégories populaires
- **Détails action** (`/stock/:symbol`) : Page détaillée pour chaque action

## 🛠️ Technologies utilisées

- React 18
- React Router
- Vite
- Recharts (graphiques)
- Lucide React (icônes)
- CSS3 (design responsive)

## 📝 Notes

Cette application est une **maquette** et ne contient pas de fonctionnalités réelles. Les données sont simulées pour permettre la création de vidéos de démonstration.
