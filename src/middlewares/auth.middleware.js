const jwt = require('jsonwebtoken');

/**
 * Verifica que la petición lleve un JWT válido en el header Authorization.
 * Header esperado: Authorization: Bearer <token>
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, message: 'Token no proporcionado' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;          // { id, nombre, correo, rol }
    next();
  } catch {
    return res.status(401).json({ ok: false, message: 'Token inválido o expirado' });
  }
};

/**
 * Solo permite el acceso a usuarios con rol 'admin'.
 * Debe usarse después de verifyToken.
 */
const soloAdmin = (req, res, next) => {
  if (req.user?.rol !== 'admin') {
    return res.status(403).json({ ok: false, message: 'Acceso denegado: se requiere rol admin' });
  }
  next();
};

module.exports = { verifyToken, soloAdmin };