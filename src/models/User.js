const { v4: uuid } = require('uuid');

class User {
  constructor({ name, email, passwordHash }) {
    this.id = uuid();
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.createdAt = new Date().toISOString();
  }

  /** Representação segura do usuário (sem o hash da senha). */
  toPublicJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      createdAt: this.createdAt,
    };
  }
}

module.exports = { User };
