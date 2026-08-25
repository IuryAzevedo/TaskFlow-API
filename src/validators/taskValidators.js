const { body, param, query } = require('express-validator');
const { STATUS_VALUES } = require('../models/Task');

const createTaskValidator = [
  body('title').trim().notEmpty().withMessage('O campo "title" é obrigatório.'),
  body('description').optional().isString(),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('priority deve ser "low", "medium" ou "high".'),
  body('projectId').optional().isString(),
];

const updateTaskValidator = [
  param('id').notEmpty(),
  body('title').optional().trim().notEmpty(),
  body('description').optional().isString(),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('status')
    .optional()
    .isIn(STATUS_VALUES)
    .withMessage(`status deve ser um dos valores: ${STATUS_VALUES.join(', ')}.`),
];

const idParamValidator = [param('id').notEmpty().withMessage('id é obrigatório na URL.')];

const listTasksValidator = [
  query('sort').optional().isIn(['priority', 'date']),
  query('search').optional().isString(),
];

module.exports = {
  createTaskValidator,
  updateTaskValidator,
  idParamValidator,
  listTasksValidator,
};
