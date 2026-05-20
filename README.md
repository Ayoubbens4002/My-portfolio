# 🌟 Portfolio Professionnel - Ayoub Bensadoun

Bienvenue dans le dépôt officiel de mon portfolio interactif et moderne. Conçu avec des technologies web de pointe, ce portfolio met en avant mon profil de **Technicien Supérieur** doté de **3 ans d'expérience**, mes projets phares (notamment le système CNCP), ainsi que mes compétences techniques avancées.

Ce site est entièrement **responsive**, **multilingue** (Français, Anglais, Arabe) avec support automatique du sens de lecture **RTL (Right-to-Left)** pour l'arabe, et dispose d'un **mode sombre/clair** dynamique.

---

## 👤 Profil Professionnel

*   **Nom Complet** : Ayoub Bensadoun (بن سعدون أيوب)
*   **Titre Professionnel** : Technicien Supérieur
*   **Expérience** : 3 ans d'activité professionnelle
*   **Localisation** : Algérie 🇩🇿
*   **Réseaux Sociaux** :
    *   [LinkedIn](https://www.linkedin.com/in/ayoub-bensadoun-82084a351/)
    *   [GitHub](https://github.com/Ayoubbens4002)
    *   [Instagram](https://www.instagram.com/ayoub_bens_22/)

---

## 🛠️ Stack Technique du Portfolio

Le portfolio a été développé avec une stack technologique ultra-moderne pour garantir une rapidité d'affichage optimale, une excellente fluidité d'animation et une maintenabilité irréprochable :

*   **Framework Principal** : React 19 (avec Vite pour un build ultra-rapide en 400ms)
*   **Stylisation & Design** : Tailwind CSS (styles de cartes en verre *Glassmorphism* et arrières-plans animés en dégradés dynamiques)
*   **Animations** : Framer Motion (animations fluides, cascade d'apparition, et ré-activation à chaque défilement de l'utilisateur)
*   **Iconographie** : Lucide React (icônes vectorielles ultra-légères et élégantes)
*   **Internationalisation (i18n)** : `react-i18next` & `i18next` (gestion trilingue avec détection automatique de la langue et inversion directionnelle RTL)

---

## 💡 Fonctionnalités Phares & Expérience Utilisateur (UX)

1.  **Changement de Langue Instantané** : Basculez entre le Français, l'Anglais et l'Arabe d'un simple clic. La disposition globale s'inverse dynamiquement pour respecter la lecture arabe (RTL).
2.  **Mode Sombre / Mode Clair** : Un sélecteur de thème préserve le confort visuel de l'utilisateur à tout moment de la journée.
3.  **Animations Ré-exécutables (Persistent Scroll)** : Les animations d'apparition des cartes et sections ne se jouent pas qu'une fois ; elles se déclenchent de manière fluide à chaque fois que la section apparaît sur l'écran pour garder le site "vivant".
4.  **Formulaire de Contact Intelligent & Anti-Panne** :
    *   **Validation complète** en temps réel (champs requis, structure d'e-mail valide).
    *   **Lancement natif (`mailto:`)** automatique vers l'adresse professionnelle `abens2625@gmail.com`.
    *   **Panneau de Secours Élite** : Si l'utilisateur n'a pas de client mail configuré sur sa machine, une interface de secours s'affiche instantanément lui proposant :
        1.  *Copier l'adresse email* en un clic (avec retour visuel de coche verte "Copié !").
        2.  *Envoyer via Gmail Web* (ouvre directement l'onglet de rédaction Gmail prérempli).
        3.  *Envoyer via Outlook Web* (ouvre Outlook en ligne prérempli).

---

## 📂 Structure du Projet & Rôle des Fichiers

Voici une cartographie simplifiée des dossiers et fichiers du projet :

```bash
Mon portfolio/
├── public/                 # Assets publics (ex: photo de profil et images de projets)
├── src/
│   ├── components/         # Mises en page et sections modulaires du site
│   │   ├── About.jsx       # Section "À propos de moi" (profil et 3 ans d'expérience)
│   │   ├── Contact.jsx     # Formulaire de contact robuste avec options de secours
│   │   ├── Footer.jsx      # Pied de page (droits, copyrights et réseaux sociaux)
│   │   ├── Hero.jsx        # Accueil interactif avec texte dynamique et photo de profil
│   │   ├── Navbar.jsx      # Barre de navigation flottante, sélecteur de langue et thème
│   │   ├── Projects.jsx    # Présentation des projets réalisés (CNCP, etc.)
│   │   ├── Services.jsx    # Liste des services (Développement web, mobile, UI/UX)
│   │   └── Skills.jsx      # Grille symétrique 3x3 de nos 9 compétences majeures
│   ├── locales/            # Fichiers dictionnaires pour les traductions
│   │   ├── ar/             # Traductions en Arabe (avec textes RTL adéquats)
│   │   ├── en/             # Traductions en Anglais
│   │   └── fr/             # Traductions en Français
│   ├── App.jsx             # Composant racine orchestrant le sens de lecture et les sections
│   ├── i18n.js             # Configuration et initialisation du traducteur multilingue
│   ├── index.css           # Thèmes CSS globaux, police Google Fonts et utilitaires Tailwind
│   └── main.jsx            # Point d'entrée de l'application React
├── index.html              # Fichier HTML principal (SEO optimisé avec balises méta)
├── package.json            # Dépendances et scripts de build du projet
└── vite.config.js          # Configuration de compilation Vite
```

---

## 🚀 Projets Présentés

### 🏆 Projet Vedette : Système de Gestion du Courrier (CNCP)
*   **Nom complet** : Système de gestion du courrier au sein du CNCP de la Poste Algérienne
*   **Technologies utilisées** : HTML5, Tailwind CSS, Javascript pur, Laravel (Jetstream & Livewire), Base de données MySQL.
*   **Description** : Système avancé de suivi des courriers et de gestion des dossiers CCP conçu spécifiquement pour le Centre National de la double Clé et de la Plinthe (**CNCP**) d'Algérie Poste. 
*   **Rendu Visuel** : Intégration de captures d'écran réelles et de fiches détaillées directement consultables par les visiteurs du site.

---

## ⚡ Les 9 Compétences Majeures Présentées (Grille Symmetrical 3x3)

1.  **HTML** (Structure sémantique SEO)
2.  **CSS & Tailwind** (Intégration pixel-perfect)
3.  **JS & React** (Applications dynamiques et réactives)
4.  **PHP & Laravel** (Backend robuste et sécurité applicative)
5.  **SQL** (Conception et requêtes de bases de données)
6.  **Java & JEE** (Développement d'applications d'entreprise)
7.  **Flutter** (Développement mobile multiplateforme)
8.  **Kotlin** (Développement d'applications Android natives)
9.  **UI / UX** (Design d'interfaces ergonomiques, animées et modernes)

---

## 🛠️ Instructions d'Installation et Lancement Local

Suivez ces étapes pour installer et exécuter le projet sur votre machine locale :

### 1. Prérequis
Assurez-vous d'avoir installé [Node.js](https://nodejs.org/) (Version 18 ou supérieure recommandée) sur votre système.

### 2. Cloner et Installer les Dépendances
Ouvrez votre terminal dans le répertoire du projet et exécutez la commande suivante pour télécharger les packages requis :
```bash
npm install
```

### 3. Lancer le Serveur de Développement Local
Démarrez le serveur local pour visualiser et éditer le projet en temps réel avec rafraîchissement à chaud (HMR) :
```bash
npm run dev
```
Ouvrez ensuite votre navigateur à l'adresse locale indiquée (généralement `http://localhost:5173`).

### 4. Compiler pour la Production (Build)
Pour générer une version ultra-optimisée, compressée et prête à être hébergée sur un serveur web de production (comme Hostinger, Vercel ou Netlify) :
```bash
npm run build
```
Cette commande génère un dossier `/dist` contenant le code HTML/JS/CSS prêt à l'emploi.

### 5. Prévisualiser la Version de Production en Local
Pour tester le build de production sur votre serveur de test local :
```bash
npm run preview
```

---

*Ce document README fait office de guide complet pour la maintenance, le déploiement et la compréhension de l'architecture logicielle du Portfolio de Ayoub Bensadoun.*
# My-portfolio
