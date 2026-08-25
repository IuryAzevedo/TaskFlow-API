const taskService = require('../services/taskService');
const { asyncHandler } = require('../utils/asyncHandler');

const create = asyncHandler(async (req, res) => {
  const { title, description, priority, projectId } = req.body;
  const task = taskService.createTask({
    title,
    description,
    priority,
    projectId,
    ownerId: req.user.id,
  });
  res.status(201).json({ success: true, data: task.toJSON() });
});

const list = asyncHandler(async (req, res) => {
  const { sort, search } = req.query;
  const tasks = taskService.listTasks(req.user.id, { sort, search });
  res.status(200).json({
    success: true,
    data: tasks.map((t) => t.toJSON()),
    count: tasks.length,
  });
});

const getOne = asyncHandler(async (req, res) => {
  const task = taskService.getTaskOrFail(req.params.id, req.user.id);
  res.status(200).json({ success: true, data: task.toJSON() });
});

const update = asyncHandler(async (req, res) => {
  const task = taskService.updateTask(req.params.id, req.user.id, req.body);
  res.status(200).json({ success: true, data: task.toJSON() });
});

const remove = asyncHandler(async (req, res) => {
  taskService.deleteTask(req.params.id, req.user.id);
  res.status(204).send();
});

module.exports = { create, list, getOne, update, remove };
