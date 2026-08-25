/**
 * Repositório em memória.
 *
 * Isolamos o acesso a dados atrás desta interface (findAll, findById, ...)
 * para que, no futuro, seja possível trocar o armazenamento em memória por
 * um banco real (Postgres, MongoDB etc.) sem alterar a camada de serviço.
 */
class UserRepository {
  constructor() {
    /** @type {Map<string, import('../models/User').User>} */
    this.usersById = new Map();
    this.usersByEmail = new Map();
  }

  create(user) {
    this.usersById.set(user.id, user);
    this.usersByEmail.set(user.email.toLowerCase(), user);
    return user;
  }

  findById(id) {
    return this.usersById.get(id) || null;
  }

  findByEmail(email) {
    return this.usersByEmail.get(email.toLowerCase()) || null;
  }

  clear() {
    this.usersById.clear();
    this.usersByEmail.clear();
  }
}

// Singleton: uma única instância compartilhada pela aplicação.
module.exports = new UserRepository();
module.exports.UserRepository = UserRepository;
