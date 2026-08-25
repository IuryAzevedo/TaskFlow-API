const { body } = require('express-validator');

const registerValidator = [
  body('name').trim().notEmpty().withMessage('O campo "name" é obrigatório.'),
  body('email').trim().isEmail().withMessage('Informe um e-mail válido.'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('A senha deve ter no mínimo 6 caracteres.'),
];

const loginValidator = [
  body('email').trim().isEmail().withMessage('Informe um e-mail válido.'),
  body('password').notEmpty().withMessage('O campo "password" é obrigatório.'),
];

module.exports = { registerValidator, loginValidator };
