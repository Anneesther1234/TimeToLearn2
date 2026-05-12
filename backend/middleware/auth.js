import jwt from 'jsonwebtoken';

export const jwtSecret = process.env.JWT_SECRET || 'monsecret123';

export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Token manquant' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Token invalide' });
  }

  jwt.verify(token, jwtSecret, (err, payload) => {
    if (err) {
      return res.status(403).json({ message: 'Token expiré ou invalide' });
    }
    req.userId = payload.userId;
    next();
  });
}
