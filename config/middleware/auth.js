const jwt = require('jsonwebtoken');
const JWT_SECRET = 'secretkey123';

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Token tidak ditemukan' });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Sesi telah berakhir, silakan login kembali' });
    req.user = decoded;
    next();
  });
}

module.exports = authMiddleware;