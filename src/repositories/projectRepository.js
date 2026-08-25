class ProjectRepository {
  constructor() {
    /** @type {Map<string, import('../models/Project').Project>} */
    this.projects = new Map();
  }

  create(project) {
    this.projects.set(project.id, project);
    return project;
  }

  findById(id) {
    return this.projects.get(id) || null;
  }

  findAllByOwner(ownerId) {
    return [...this.projects.values()].filter((p) => p.ownerId === ownerId);
  }

  delete(id) {
    return this.projects.delete(id);
  }

  clear() {
    this.projects.clear();
  }
}

module.exports = new ProjectRepository();
module.exports.ProjectRepository = ProjectRepository;
