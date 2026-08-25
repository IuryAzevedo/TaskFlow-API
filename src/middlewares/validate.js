const { validationResult } = require('express-validator');
const { ApiError } = require('../utils/ApiError');

/**
 * Executa após os validadores do express-validator e transforma
 * eventuais erros de validação em um ApiError 400 padronizado.
 */
function validate(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const details = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return next(ApiError.badRequest('Erro de validação.', details));
  }

  return next();
}

module.exports = { validate };
