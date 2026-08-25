const projectService = require('../services/projectService');
const { asyncHandler } = require('../utils/asyncHandler');

const create = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const project = projectService.createProject({ name, description, ownerId: req.user.id });
  res.status(201).json({ success: true, data: project });
});

const list = asyncHandler(async (req, res) => {
  const projects = projectService.listProjects(req.user.id);
  res.status(200).json({ success: true, data: projects, count: projects.length });
});

const getOne = asyncHandler(async (req, res) => {
  const project = projectService.getProjectOrFail(req.params.id, req.user.id);
  res.status(200).json({ success: true, data: project });
});

const remove = asyncHandler(async (req, res) => {
  projectService.deleteProject(req.params.id, req.user.id);
  res.status(204).send();
});

module.exports = { create, list, getOne, remove };
