import { Router } from 'express';
import pool from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

router.get('/recent', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT n.id, n.titre, n.contenu, d.nom AS domaine
       FROM notions n
       JOIN domaines d ON n.id_domaine = d.id
       WHERE d.id_utilisateur = ?
       ORDER BY n.id DESC
       LIMIT 4`,
      [req.userId]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les notions récentes.' });
  }
});

router.get('/domaines/:domainId', async (req, res) => {
  try {
    const { domainId } = req.params;
    const [rows] = await pool.query('SELECT * FROM notions WHERE id_domaine = ?', [domainId]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de charger les notions.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { titre, contenu, id_domaine } = req.body;
    if (!titre || !id_domaine) {
      return res.status(400).json({ message: 'Titre et domaine sont requis.' });
    }
    const [result] = await pool.query(
      'INSERT INTO notions (titre, contenu, id_domaine) VALUES (?, ?, ?)',
      [titre, contenu || '', id_domaine]
    );
    res.json({ id: result.insertId, titre, contenu, id_domaine });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de créer la notion.' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { titre, contenu } = req.body;
    const { id } = req.params;
    await pool.query('UPDATE notions SET titre = ?, contenu = ? WHERE id = ?', [titre, contenu || '', id]);
    res.json({ message: 'Notion mise à jour.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de mettre à jour la notion.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM notions WHERE id = ?', [id]);
    res.json({ message: 'Notion supprimée.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer la notion.' });
  }
});

export default router;
