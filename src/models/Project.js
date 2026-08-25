const { v4: uuid } = require('uuid');

class Project {
  constructor({ name, description = '', ownerId }) {
    this.id = uuid();
    this.name = name;
    this.description = description;
    this.ownerId = ownerId;
    this.createdAt = new Date().toISOString();
    this.updatedAt = this.createdAt;
  }
}

module.exports = { Project };
