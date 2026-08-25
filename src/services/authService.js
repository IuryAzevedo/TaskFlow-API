const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/userRepository');
const { User } = require('../models/User');
const { ApiError } = require('../utils/ApiError');
const { generateToken } = require('../utils/generateToken');

const SALT_ROUNDS = 10;

async function register({ name, email, password }) {
  const existingUser = userRepository.findByEmail(email);
  if (existingUser) {
    throw ApiError.conflict('Já existe um usuário cadastrado com este e-mail.');
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = new User({ name, email, passwordHash });
  userRepository.create(user);

  const token = generateToken(user);
  return { user: user.toPublicJSON(), token };
}

async function login({ email, password }) {
  const user = userRepository.findByEmail(email);
  if (!user) {
    throw ApiError.unauthorized('Credenciais inválidas.');
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    throw ApiError.unauthorized('Credenciais inválidas.');
  }

  const token = generateToken(user);
  return { user: user.toPublicJSON(), token };
}

module.exports = { register, login };
