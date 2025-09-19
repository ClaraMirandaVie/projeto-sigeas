const jwt = require('jsonwebtoken');
require('dotenv').config();

function authMiddleware(requiredRole) {
  return (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: 'Token não fornecido' });
    const token = header.split(' ')[1];
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload;
      if (requiredRole && payload.perfil !== requiredRole && payload.perfil !== 'admin') {
        return res.status(403).json({ message: 'Acesso negado' });
      }
      next();
    } catch (err) {
      res.status(401).json({ message: 'Token inválido' });
    }
  };
}

module.exports = authMiddleware;
