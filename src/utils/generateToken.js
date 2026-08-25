const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

/**
 * Gera um JWT assinado contendo o id e o email do usuário.
 * @param {{ id: string, email: string }} user
 */
function generateToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

module.exports = { generateToken };
