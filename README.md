# TimeToLearn — Guide de démarrage complet

## Architecture du projet

```
projet/
├── backend/
│   ├── middleware/
│   │   └── auth.js          ← Vérification du token JWT
│   ├── routes/
│   │   ├── auth.js          ← Connexion / inscription
│   │   ├── domaines.js      ← CRUD domaines
│   │   ├── quiz.js          ← CRUD quiz
│   │   └── taches.js        ← CRUD tâches
│   ├── db.js                ← Connexion MySQL
│   ├── server.js            ← Serveur Express
│   ├── init.sql             ← Structure + données d'exemple
│   └── package.json
└── frontend/
    ├── screens/
    │   ├── Login.js         ← Page de connexion
    │   ├── Accueil.js       ← Tableau de bord
    │   ├── Domaines.js      ← Liste des domaines
    │   ├── AjoutDomaine.js  ← Formulaire ajout domaine
    │   ├── Taches.js        ← Tâches d'un domaine
    │   ├── AjoutTache.js    ← Formulaire ajout tâche
    │   └── TachesMois.js    ← Tâches du mois
    ├── api.js               ← URL de base + headers
    ├── styles.js            ← Styles partagés
    └── App.js               ← Navigation principale
```

---

## ÉTAPE 1 — Préparer la base de données MySQL

Depuis le shell MySQL :
```sql
SOURCE /chemin/vers/backend/init.sql;
```

**Utilisateur de test :**
- Email : `anne@example.com`
- Mot de passe : `password123`

---

## ÉTAPE 2 — Lancer le backend

### 2.1 Installer les dépendances

```bash
cd backend
npm install
```

### 2.2 Configurer la connexion MySQL (si nécessaire)

Si ton MySQL a un mot de passe, modifie `db.js` :

```js
password: 'MOT_DE_PASSE',
```

### 2.3 Démarrer le serveur

```bash
npm start
```

Affichage attendu :
```
🚀 Serveur démarré sur http://localhost:3001
```

---

## ÉTAPE 3 — Lancer le frontend avec Expo

Expo est l'outil le plus simple pour démarrer avec React Native.
Tu n'as pas besoin d'Android Studio ni de Xcode pour tester sur ton téléphone !


### 3.1 Installer les dépendances du projet

```bash
cd frontend
npx expo install expo@^54.0.0 --fix
```

### 3.2 Configurer l'URL du backend

Dans `frontend/api.js`, modifie `BASE_URL` en changeant l'adresse de votre machine :

| `http://X.X.X.X:3001` |

### 3.4 Lancer l'application

```bash
cd frontend
npx expo start 
npm start
set REACT_NATIVE_PACKAGER_HOSTNAME=172.20.10.4 && npx expo start --lan
```
