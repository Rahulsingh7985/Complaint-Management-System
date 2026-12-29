const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

exports.requireAuth = (req, res, next) => {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '');
  try {
    req.user = jwt.verify(token, jwtSecret);
    next();
  } catch {
    res.status(401).json({ error: 'Please log in' });
  }
};

exports.requireAdmin = (req, res, next) =>
  req.user.role === 1 ? next() : res.status(403).json({ error: 'Admins only' });
