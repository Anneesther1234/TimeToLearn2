
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db.js';
import { jwtSecret, authenticateToken } from '../middleware/auth.js';

const router = Router();

// ─────────────────────────────────────────────
// POST /api/auth/register — Créer un compte
// Body attendu : { nom, email, mot_de_passe }
// ─────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { nom, email, mot_de_passe } = req.body;
    if (!nom || !email || !mot_de_passe) {
      return res.status(400).json({ message: 'Nom, email et mot de passe sont requis.' });
    }

    // Vérifier si l'email est déjà utilisé
    const [existing] = await pool.query('SELECT id FROM utilisateurs WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé.' });
    }

    // Hasher le mot de passe avant de le stocker
    const hash = await bcrypt.hash(mot_de_passe, 10);
    const [result] = await pool.query(
      'INSERT INTO utilisateurs (nom, email, mot_de_passe_hash) VALUES (?, ?, ?)',
      [nom, email, hash]
    );

    // Générer le token JWT
    const token = jwt.sign({ userId: result.insertId }, jwtSecret, { expiresIn: '7d' });
    res.json({ token, user: { id: result.insertId, nom, email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de l\'inscription.' });
  }
});

// ─────────────────────────────────────────────
// POST /api/auth/login — Se connecter
// Body attendu : { email, mot_de_passe }
// ─────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;
    if (!email || !mot_de_passe) {
      return res.status(400).json({ message: 'Email et mot de passe sont requis.' });
    }

    const [rows] = await pool.query('SELECT * FROM utilisateurs WHERE email = ?', [email]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    // Comparer le mot de passe saisi avec le hash en base
    const validPassword = await bcrypt.compare(mot_de_passe, user.mot_de_passe_hash);
    if (!validPassword) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    const token = jwt.sign({ userId: user.id }, jwtSecret, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, nom: user.nom, email: user.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
});

export default router;
