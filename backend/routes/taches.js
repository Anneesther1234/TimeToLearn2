import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

// ─────────────────────────────────────────────
// GET /api/taches/domaine/:id — Tâches d'un domaine spécifique
// ─────────────────────────────────────────────
router.get('/domaine/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // On vérifie aussi que le domaine appartient à l'utilisateur connecté
    const [rows] = await pool.query(
      `SELECT t.* FROM taches t
       JOIN domaines d ON t.id_domaine = d.id
       WHERE t.id_domaine = ? AND d.id_utilisateur = ?
       ORDER BY t.date_heure ASC`,
      [id, req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les tâches.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/taches/aujourd-hui — Tâches du jour
// ─────────────────────────────────────────────
router.get('/aujourd-hui', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.*, d.nom AS nom_domaine FROM taches t
       JOIN domaines d ON t.id_domaine = d.id
       WHERE d.id_utilisateur = ?
         AND DATE(t.date_heure) = CURDATE()
       ORDER BY t.date_heure ASC`,
      [req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les tâches du jour.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/taches/mois — Tâches du mois en cours
// ─────────────────────────────────────────────
router.get('/mois', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.*, d.nom AS nom_domaine FROM taches t
       JOIN domaines d ON t.id_domaine = d.id
       WHERE d.id_utilisateur = ?
         AND MONTH(t.date_heure) = MONTH(CURDATE())
         AND YEAR(t.date_heure) = YEAR(CURDATE())
       ORDER BY t.date_heure ASC`,
      [req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les tâches du mois.' });
  }
});

// ─────────────────────────────────────────────
// GET /api/taches/non-terminees/count — Nombre total de tâches non terminées
// ─────────────────────────────────────────────
router.get('/non-terminees/count', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT COUNT(*) AS total FROM taches t
       JOIN domaines d ON t.id_domaine = d.id
       WHERE d.id_utilisateur = ? AND t.terminee = 0`,
      [req.userId]
    );
    res.json({ total: rows[0].total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de compter les tâches.' });
  }
});

// ─────────────────────────────────────────────
// POST /api/taches — Créer une nouvelle tâche
// Body attendu : { id_domaine, titre, description, date_heure }
// ─────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { id_domaine, titre, description, date_heure } = req.body;

    if (!id_domaine || !titre || !date_heure) {
      return res.status(400).json({ message: 'Domaine, titre et date sont requis.' });
    }

    const [result] = await pool.query(
      'INSERT INTO taches (id_domaine, titre, description, date_heure) VALUES (?, ?, ?, ?)',
      [id_domaine, titre, description || '', date_heure]
    );

    res.json({ id: result.insertId, id_domaine, titre, description, date_heure, progression: 0, terminee: 0 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de créer la tâche.' });
  }
});

// ─────────────────────────────────────────────
// PUT /api/taches/:id/progression — Mettre à jour la progression (0-100)
// Body attendu : { progression }
// ─────────────────────────────────────────────
router.put('/:id/progression', async (req, res) => {
  try {
    const { id } = req.params;
    const { progression } = req.body;

    // Validation : la progression doit être entre 0 et 100
    if (progression < 0 || progression > 100) {
      return res.status(400).json({ message: 'La progression doit être entre 0 et 100.' });
    }

    await pool.query(
      'UPDATE taches SET progression = ? WHERE id = ?',
      [progression, id]
    );

    res.json({ message: 'Progression mise à jour.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de mettre à jour la progression.' });
  }
});

// ─────────────────────────────────────────────
// PUT /api/taches/:id/terminer — Marquer une tâche comme terminée
// ─────────────────────────────────────────────
router.put('/:id/terminer', async (req, res) => {
  try {
    const { id } = req.params;

    // On passe terminee à 1 et progression à 100 automatiquement
    await pool.query(
      'UPDATE taches SET terminee = 1, progression = 100 WHERE id = ?',
      [id]
    );

    res.json({ message: 'Tâche marquée comme terminée.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de terminer la tâche.' });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/taches/:id — Supprimer une tâche
// ─────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM taches WHERE id = ?', [id]);
    res.json({ message: 'Tâche supprimée.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer la tâche.' });
  }
});

export default router;
