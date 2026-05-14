import jwt from 'jsonwebtoken';

export const jwtSecret = process.env.JWT_SECRET || 'monsecret123';

export function authenticateToken(req, res, next) {
  // Le token est dans le header : "Authorization: Bearer <token>"
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Token manquant' });
  }

  const token = authHeader.split(' ')[1]; // On extrait le token après "Bearer"
  if (!token) {
    return res.status(401).json({ message: 'Token invalide' });
  }

  // On vérifie que le token est valide et non expiré
  jwt.verify(token, jwtSecret, (err, payload) => {
    if (err) {
      return res.status(403).json({ message: 'Token expiré ou invalide' });
    }
    // On attache l'ID utilisateur à la requête pour l'utiliser dans les routes
    req.userId = payload.userId;
    next(); 
  });
}
