/**
 * Envolve uma função de controller assíncrona e encaminha qualquer erro
 * para o middleware de tratamento de erros do Express, evitando
 * blocos try/catch repetidos em cada rota.
 *
 * @param {(req, res, next) => Promise<void>} fn
 */
function asyncHandler(fn) {
  return function wrapped(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = { asyncHandler };
