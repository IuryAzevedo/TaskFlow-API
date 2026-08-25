const projectRepository = require('../repositories/projectRepository');
const { Project } = require('../models/Project');
const { ApiError } = require('../utils/ApiError');

function createProject({ name, description, ownerId }) {
  const project = new Project({ name, description, ownerId });
  return projectRepository.create(project);
}

function listProjects(ownerId) {
  return projectRepository.findAllByOwner(ownerId);
}

function getProjectOrFail(id, ownerId) {
  const project = projectRepository.findById(id);
  if (!project || project.ownerId !== ownerId) {
    throw ApiError.notFound('Projeto não encontrado.');
  }
  return project;
}

function deleteProject(id, ownerId) {
  const project = getProjectOrFail(id, ownerId);
  projectRepository.delete(project.id);
}

module.exports = { createProject, listProjects, getProjectOrFail, deleteProject };
