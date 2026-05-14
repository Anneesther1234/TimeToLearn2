import 'dotenv/config';
import express, { json } from 'express';
import cors from 'cors';

// Import des routes existantes
import authRoutes from './routes/auth.js';
import domainesRoutes from './routes/domaines.js';

// Import des nouvelles routes
import tachesRoutes from './routes/taches.js';
import quizRoutes from './routes/quiz.js';

const app = express();

// Middleware globaux
app.use(cors());       
app.use(json());        

// Déclaration des routes
app.use('/api/auth', authRoutes);          // Connexion / inscription
app.use('/api/domaines', domainesRoutes);  // CRUD domaines
app.use('/api/taches', tachesRoutes);     // CRUD tâches
app.use('/api/quiz', quizRoutes);      // CRUD quiz

// Route de test pour vérifier que le serveur tourne
app.get('/', (req, res) => {
  res.send('✅ TimeToLearn backend is running!');
});

// Démarrage du serveur sur le port 3001
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${port}`);
});
