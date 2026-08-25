const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const { ApiError } = require('../utils/ApiError');
const userRepository = require('../repositories/userRepository');

/**
 * Exige um Bearer token JWT válido no header Authorization.
 * Em caso de sucesso, popula req.user com { id, email }.
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(ApiError.unauthorized('Token de autenticação ausente.'));
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, env.jwtSecret);
    const user = userRepository.findById(payload.sub);

    if (!user) {
      return next(ApiError.unauthorized('Usuário do token não existe mais.'));
    }

    req.user = { id: user.id, email: user.email };
    return next();
  } catch (err) {
    return next(ApiError.unauthorized('Token inválido ou expirado.'));
  }
}

module.exports = { authMiddleware };
