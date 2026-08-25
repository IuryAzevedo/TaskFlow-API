const { body, param } = require('express-validator');

const createProjectValidator = [
  body('name').trim().notEmpty().withMessage('O campo "name" é obrigatório.'),
  body('description').optional().isString(),
];

const idParamValidator = [param('id').notEmpty().withMessage('id é obrigatório na URL.')];

module.exports = { createProjectValidator, idParamValidator };
