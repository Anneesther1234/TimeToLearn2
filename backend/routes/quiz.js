import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM quiz WHERE id_utilisateur = ? ORDER BY id DESC', [req.userId]);
    const parsed = rows.map((item) => ({ ...item, questions: JSON.parse(item.questions || '[]') }));
    res.json(parsed);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les quiz.' });
  }
});

router.get('/generate/:domainId', async (req, res) => {
  try {
    const { domainId } = req.params;
    const [domainRows] = await pool.query('SELECT nom FROM domaines WHERE id = ? AND id_utilisateur = ?', [domainId, req.userId]);
    if (domainRows.length === 0) {
      return res.status(404).json({ message: 'Domaine introuvable.' });
    }
    const domain = domainRows[0];
    const [notions] = await pool.query('SELECT titre FROM notions WHERE id_domaine = ?', [domainId]);
    if (notions.length === 0) {
      return res.status(400).json({ message: 'Aucune notion trouvée pour ce domaine.' });
    }

    const questions = notions.map((item, index) => ({
      id: index + 1,
      question: `Quel est le nom de la notion présentée ?`,
      answer: item.titre,
    }));

    const quizTitle = `Quiz ${domain.nom}`;
    const [result] = await pool.query(
      'INSERT INTO quiz (titre, questions, score, id_utilisateur, id_domaine) VALUES (?, ?, ?, ?, ?)',
      [quizTitle, JSON.stringify(questions), 0, req.userId, domainId]
    );

    res.json({ id: result.insertId, titre: quizTitle, questions, score: 0, id_utilisateur: req.userId, id_domaine: Number(domainId) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de générer le quiz.' });
  }
});

export default router;
