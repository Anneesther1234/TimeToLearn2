import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM revisions WHERE id_utilisateur = ? ORDER BY date_prevue ASC',
      [req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les révisions.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { titre, date_prevue, progression, id_domaine } = req.body;
    if (!titre || !date_prevue) {
      return res.status(400).json({ message: 'Titre et date sont requis.' });
    }
    const [result] = await pool.query(
      'INSERT INTO revisions (titre, date_prevue, progression, id_utilisateur, id_domaine) VALUES (?, ?, ?, ?, ?)',
      [titre, date_prevue, progression || 0, req.userId, id_domaine || null]
    );
    res.json({ id: result.insertId, titre, date_prevue, progression: progression || 0, id_utilisateur: req.userId, id_domaine: id_domaine || null });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de créer la révision.' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { titre, date_prevue, progression } = req.body;
    const { id } = req.params;
    await pool.query(
      'UPDATE revisions SET titre = ?, date_prevue = ?, progression = ? WHERE id = ? AND id_utilisateur = ?',
      [titre, date_prevue, progression || 0, id, req.userId]
    );
    res.json({ message: 'Révision mise à jour.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de mettre à jour la révision.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM revisions WHERE id = ? AND id_utilisateur = ?', [id, req.userId]);
    res.json({ message: 'Révision supprimée.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer la révision.' });
  }
});

export default router;
