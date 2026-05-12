import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM domaines WHERE id_utilisateur = ?', [req.userId]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les domaines.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { nom, description } = req.body;
    if (!nom) {
      return res.status(400).json({ message: 'Le nom du domaine est requis.' });
    }
    const [result] = await pool.query(
      'INSERT INTO domaines (nom, description, id_utilisateur) VALUES (?, ?, ?)',
      [nom, description || '', req.userId]
    );
    res.json({ id: result.insertId, nom, description, id_utilisateur: req.userId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de créer le domaine.' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { nom, description } = req.body;
    const { id } = req.params;
    await pool.query(
      'UPDATE domaines SET nom = ?, description = ? WHERE id = ? AND id_utilisateur = ?',
      [nom, description || '', id, req.userId]
    );
    res.json({ message: 'Domaine mis à jour.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de mettre à jour le domaine.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM domaines WHERE id = ? AND id_utilisateur = ?', [id, req.userId]);
    res.json({ message: 'Domaine supprimé.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer le domaine.' });
  }
});

export default router;
