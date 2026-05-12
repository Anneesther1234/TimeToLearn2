import 'dotenv/config';
import express, { json } from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import domainesRoutes from './routes/domaines.js';
import notionsRoutes from './routes/notions.js';
import evenementsRoutes from './routes/evenements.js';
import revisionsRoutes from './routes/revisions.js';
import quizRoutes from './routes/quiz.js';

const app = express();
app.use(cors());
app.use(json());

app.use('/api/auth', authRoutes);
app.use('/api/domaines', domainesRoutes);
app.use('/api/notions', notionsRoutes);
app.use('/api/evenements', evenementsRoutes);
app.use('/api/revisions', revisionsRoutes);
app.use('/api/quiz', quizRoutes);

app.get('/', (req, res) => {
  res.send('TimeToLearn backend is running');
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
