# AI-KARANGUÉ Launch Event Management

Une application React moderne pour la gestion des inscriptions à l'événement de lancement d'AI-KARANGUÉ, incluant un portail d'inscription pour les participants et un centre de presse pour les médias.

## 🚀 Fonctionnalités

- **React 18** - Version React avec améliorations de rendu et fonctionnalités concurrentes
- **Supabase** - Backend-as-a-Service pour l'authentification et la base de données
- **Vite** - Outil de build ultra-rapide et serveur de développement
- **TailwindCSS** - Framework CSS utility-first avec personnalisation étendue
- **React Router v6** - Routage déclaratif pour les applications React
- **Authentification** - Système d'authentification complet avec Supabase
- **Gestion des formulaires** - React Hook Form pour une gestion efficace des formulaires
- **Animation** - Framer Motion pour des animations UI fluides
- **Responsive Design** - Interface adaptée à tous les appareils

## 📋 Prérequis

- Node.js (v14.x ou plus récent)
- npm ou yarn
- Compte Supabase (gratuit)

## 🛠️ Installation

1. Clonez le repository :
   ```bash
   git clone https://github.com/votre-username/ai-karangu-launch.git
   cd ai-karangu-launch
   ```

2. Installez les dépendances :
   ```bash
   npm install
   ```

3. Configurez les variables d'environnement :
   ```bash
   cp .env.example .env
   ```
   
   Puis éditez le fichier `.env` avec vos informations Supabase :
   ```
   VITE_SUPABASE_URL=votre_url_supabase
   VITE_SUPABASE_ANON_KEY=votre_clé_anon_supabase
   ```

4. Démarrez le serveur de développement :
   ```bash
   npm start
   ```

## 🗄️ Configuration Supabase

1. Créez un projet sur [Supabase](https://supabase.com)
2. Exécutez la migration SQL fournie dans `supabase/migrations/`
3. Copiez l'URL du projet et la clé anonyme dans votre fichier `.env`
4. Activez l'authentification par email dans les paramètres Supabase

## 📁 Structure du Projet

```
ai-karangu-launch/
├── public/                    # Assets statiques
├── src/
│   ├── components/            # Composants UI réutilisables
│   │   └── ui/               # Composants UI de base
│   ├── contexts/             # Contextes React (Auth)
│   ├── lib/                  # Configuration Supabase
│   ├── pages/                # Pages de l'application
│   │   ├── event-registration-portal/  # Portail d'inscription
│   │   └── media-center-press-kit/     # Centre de presse
│   ├── services/             # Services API
│   ├── styles/               # Styles globaux
│   └── utils/                # Utilitaires
├── supabase/
│   └── migrations/           # Migrations de base de données
├── .env.example              # Template des variables d'environnement
└── README.md
```

## 🎯 Pages Disponibles

- **/** - Portail d'inscription à l'événement
- **/media-center-press-kit** - Centre de presse et kit média
- **/event-registration-portal** - Portail d'inscription (alias)

## 🔐 Authentification

L'application utilise Supabase Auth avec :
- Inscription par email
- Connexion par email/mot de passe
- Gestion des rôles (admin, media, attendee)
- Sessions persistantes

## 🎨 Styling

Ce projet utilise Tailwind CSS avec :
- Plugin Forms pour le styling des formulaires
- Plugin Typography pour le styling du texte
- Plugin Aspect Ratio pour les éléments responsifs
- Animations fluides avec Framer Motion

## 📦 Déploiement

Construisez l'application pour la production :

```bash
npm run build
```

L'application sera construite dans le dossier `build/`.

## 🔧 Scripts Disponibles

- `npm start` - Démarre le serveur de développement
- `npm run build` - Construit l'application pour la production
- `npm run serve` - Aperçu de la version de production

## 🤝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- Construit avec [Rocket.new](https://rocket.new)
- Propulsé par React et Vite
- Stylisé avec Tailwind CSS
- Backend avec Supabase

Construit avec ❤️ sur Rocket.new
