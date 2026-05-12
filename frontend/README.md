# TimeToLearn

Application mobile React Native pour la gestion de l’apprentissage avec backend Node.js / Express et base de données MySQL.

## Structure du projet

- `backend/` : serveur Node.js et API Express
- `screens/`, `components/`, `App.js` : application React Native Expo

## Installation et lancement

1. Ouvrir un terminal à la racine du projet
2. Installer les dépendances :
   - `npm install`
3. Importer le fichier SQL dans MySQL :
   - `mysql -u root -p < backend/init.sql`
   - ou utiliser un outil comme MySQL Workbench / phpMyAdmin
4. Lancer le backend :
   - `npm run server`
5. Lancer l’application React Native :
   - `npm start`

> Si tu utilises un appareil mobile ou un émulateur Android, vérifie l’adresse API dans les fichiers `screens/*.js`. Par défaut, c’est `http://localhost:3000`.

## Variables d’environnement backend

Tu peux copier `backend/.env.example` en `.env` pour personnaliser la connexion MySQL et le secret JWT.

## Démonstration de l’application

- Connexion : `anne@example.com` / `password123`
- Inscription : crée un nouveau compte depuis l’écran d’inscription
- Domaines : ajouter, modifier, supprimer un domaine
- Notions : gérer les notions d’un domaine
- Événements : organiser des événements à venir
- Révisions : programmer des révisions et suivre la progression
- Quiz : générer un quiz depuis un domaine

## Notes importantes

- Le frontend utilise `fetch` uniquement pour communiquer avec le backend
- Pas de Redux ou contexte complexe : uniquement `useState` et `useEffect`
- Le design s’inspire de `src/Main.js` avec des cartes, des couleurs douces et des coins arrondis
