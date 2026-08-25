class TaskRepository {
  constructor() {
    /** @type {Map<string, import('../models/Task').Task>} */
    this.tasks = new Map();
  }

  create(task) {
    this.tasks.set(task.id, task);
    return task;
  }

  findById(id) {
    return this.tasks.get(id) || null;
  }

  findAllByOwner(ownerId) {
    return [...this.tasks.values()].filter((t) => t.ownerId === ownerId);
  }

  delete(id) {
    return this.tasks.delete(id);
  }

  clear() {
    this.tasks.clear();
  }
}

module.exports = new TaskRepository();
module.exports.TaskRepository = TaskRepository;
