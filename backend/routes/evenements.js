import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM evenements WHERE id_utilisateur = ? ORDER BY date_heure ASC',
      [req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les événements.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { titre, date_heure, type } = req.body;
    if (!titre || !date_heure) {
      return res.status(400).json({ message: 'Titre et date sont requis.' });
    }
    const [result] = await pool.query(
      'INSERT INTO evenements (titre, date_heure, type, id_utilisateur) VALUES (?, ?, ?, ?)',
      [titre, date_heure, type || 'général', req.userId]
    );
    res.json({ id: result.insertId, titre, date_heure, type, id_utilisateur: req.userId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de créer l’événement.' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { titre, date_heure, type } = req.body;
    const { id } = req.params;
    await pool.query(
      'UPDATE evenements SET titre = ?, date_heure = ?, type = ? WHERE id = ? AND id_utilisateur = ?',
      [titre, date_heure, type || 'général', id, req.userId]
    );
    res.json({ message: 'Événement mis à jour.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de mettre à jour l’événement.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM evenements WHERE id = ? AND id_utilisateur = ?', [id, req.userId]);
    res.json({ message: 'Événement supprimé.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer l’événement.' });
  }
});

export default router;
