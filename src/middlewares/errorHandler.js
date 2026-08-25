const { logger } = require('../utils/logger');

/**
 * Middleware global de erros. Deve ser o último middleware registrado.
 * Erros operacionais (ApiError) retornam a mensagem original;
 * erros inesperados são logados e uma mensagem genérica é retornada,
 * evitando vazar detalhes internos da aplicação.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const isOperational = err.isOperational === true;

  if (!isOperational) {
    logger.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message: isOperational ? err.message : 'Erro interno do servidor.',
    ...(err.details ? { details: err.details } : {}),
  });
}

module.exports = { errorHandler };
