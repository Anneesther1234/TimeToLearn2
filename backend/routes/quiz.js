import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);



// ─────────────────────────────────────────────
// PUT /api/quiz/:id/reponse
// Enregistre la reponse a une question et met a jour le score
// Body : { numeroQuestion, reponseUtilisateur }
// ─────────────────────────────────────────────
router.put('/:id/reponse', async (req, res) => {
  try {
    const { id } = req.params;
    const { numeroQuestion, reponseUtilisateur } = req.body;

    // Verifier que la question appartient bien a ce quiz
    const [rows] = await pool.query(
      'SELECT * FROM quiz_questions WHERE id_quiz = ? AND numero = ?',
      [id, numeroQuestion]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Question non trouvee.' });
    }

    const question = rows[0];
    const estCorrecte = reponseUtilisateur === question.bonne_reponse;

    // Sauvegarder la reponse de l'utilisateur
    await pool.query(
      'UPDATE quiz_questions SET reponse_utilisateur = ? WHERE id_quiz = ? AND numero = ?',
      [reponseUtilisateur, id, numeroQuestion]
    );

    // Recalculer le score total du quiz
    const [scoreRows] = await pool.query(
      `SELECT COUNT(*) AS bonnes
       FROM quiz_questions
       WHERE id_quiz = ? AND reponse_utilisateur = bonne_reponse`,
      [id]
    );
    const nouveauScore = scoreRows[0].bonnes;

    await pool.query('UPDATE quiz SET score = ? WHERE id = ?', [nouveauScore, id]);

    res.json({ correcte: estCorrecte, score: nouveauScore });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de sauvegarder la reponse.' });
  }
});

// ─────────────────────────────────────────────
// PUT /api/quiz/:id/terminer
// Marque le quiz comme termine
// ─────────────────────────────────────────────
router.put('/:id/terminer', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(
      'UPDATE quiz SET termine = 1 WHERE id = ? AND id_utilisateur = ?',
      [id, req.userId]
    );
    res.json({ message: 'Quiz termine.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de terminer le quiz.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/quiz/historique
// Retourne tous les quiz de l'utilisateur (du plus recent au plus ancien)
// ─────────────────────────────────────────────
router.get('/historique', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, notion, nombre_questions, score, total, termine, date_creation
       FROM quiz
       WHERE id_utilisateur = ?
       ORDER BY date_creation DESC`,
      [req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger l historique.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/quiz/:id
// Retourne le detail d'un quiz (questions + reponses)
// ─────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [quizRows] = await pool.query(
      'SELECT * FROM quiz WHERE id = ? AND id_utilisateur = ?',
      [id, req.userId]
    );
    if (quizRows.length === 0) {
      return res.status(404).json({ message: 'Quiz non trouve.' });
    }

    const [questions] = await pool.query(
      'SELECT * FROM quiz_questions WHERE id_quiz = ? ORDER BY numero ASC',
      [id]
    );

    // Convertir propositions de JSON string en tableau JS
    const questionsFormatees = questions.map(q => ({
      ...q,
      propositions: typeof q.propositions === 'string'
        ? JSON.parse(q.propositions)
        : q.propositions,
    }));

    res.json({ ...quizRows[0], questions: questionsFormatees });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger le quiz.' });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/quiz/:id
// Supprime un quiz de l'historique
// ─────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(
      'DELETE FROM quiz WHERE id = ? AND id_utilisateur = ?',
      [id, req.userId]
    );
    res.json({ message: 'Quiz supprime.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer le quiz.' });
  }
});

export default router;
