import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

// Toutes les routes de ce fichier nécessitent d'être connecté (token JWT)
router.use(authenticateToken);

// ─────────────────────────────────────────────
// GET /api/domaines — Récupère tous les domaines de l'utilisateur connecté
// ─────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    // req.userId est ajouté par le middleware authenticateToken
    const [rows] = await pool.query(
      'SELECT * FROM domaines WHERE id_utilisateur = ? ORDER BY date_creation DESC',
      [req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les domaines.' });
  }
});

// ─────────────────────────────────────────────
// POST /api/domaines — Créer un nouveau domaine
// Body attendu : { nom, description }
// ─────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { nom, description } = req.body;

    // Vérification : le nom est obligatoire
    if (!nom) {
      return res.status(400).json({ message: 'Le nom du domaine est requis.' });
    }

    const [result] = await pool.query(
      'INSERT INTO domaines (nom, description, id_utilisateur) VALUES (?, ?, ?)',
      [nom, description || '', req.userId]
    );

    // On retourne le domaine créé avec son ID
    res.json({ id: result.insertId, nom, description, id_utilisateur: req.userId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de créer le domaine.' });
  }
});

// ─────────────────────────────────────────────
// PUT /api/domaines/:id — Modifier un domaine existant
// Body attendu : { nom, description }
// ─────────────────────────────────────────────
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

// ─────────────────────────────────────────────
// DELETE /api/domaines/:id — Supprimer un domaine (et ses tâches par CASCADE)
// ─────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(
      'DELETE FROM domaines WHERE id = ? AND id_utilisateur = ?',
      [id, req.userId]
    );
    res.json({ message: 'Domaine supprimé.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer le domaine.' });
  }
});

export default router;
