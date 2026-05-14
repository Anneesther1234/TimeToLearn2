
export const BASE_URL = 'http://172.20.10.4:3001'; 
// Fonction utilitaire : retourne les headers avec le token JWT
export function getHeaders(token) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,  
  };
}
