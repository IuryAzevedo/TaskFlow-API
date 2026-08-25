const taskRepository = require('../repositories/taskRepository');
const { Task } = require('../models/Task');
const { ApiError } = require('../utils/ApiError');
const { PriorityQueue } = require('../algorithms/priorityQueue');
const { mergeSort } = require('../algorithms/mergeSort');
const { binarySearch } = require('../algorithms/binarySearch');

function createTask({ title, description, priority, ownerId, projectId }) {
  const task = new Task({ title, description, priority, ownerId, projectId });
  return taskRepository.create(task);
}

function getTaskOrFail(id, ownerId) {
  const task = taskRepository.findById(id);
  if (!task || task.ownerId !== ownerId) {
    throw ApiError.notFound('Tarefa não encontrada.');
  }
  return task;
}

/**
 * Lista as tarefas do usuário, com suporte opcional a:
 *  - sort=priority -> ordena usando uma fila de prioridade (min-heap)
 *  - sort=date     -> ordena por data de criação usando merge sort
 *  - search=<texto>-> busca exata por título usando busca binária
 *    sobre uma cópia ordenada alfabeticamente (O(log n))
 */
function listTasks(ownerId, { sort, search } = {}) {
  let tasks = taskRepository.findAllByOwner(ownerId);

  if (search) {
    const byTitle = mergeSort(tasks, (a, b) => a.title.localeCompare(b.title));
    const index = binarySearch(byTitle, search.toLowerCase(), (t) => t.title.toLowerCase());
    return index === -1 ? [] : [byTitle[index]];
  }

  if (sort === 'priority') {
    const pq = new PriorityQueue((a, b) => a.priorityWeight - b.priorityWeight);
    tasks.forEach((task) => pq.insert(task));
    return pq.toSortedArray();
  }

  if (sort === 'date') {
    tasks = mergeSort(tasks, (a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  return tasks;
}

function updateTask(id, ownerId, changes) {
  const task = getTaskOrFail(id, ownerId);
  task.update(changes);
  return task;
}

function deleteTask(id, ownerId) {
  const task = getTaskOrFail(id, ownerId);
  taskRepository.delete(task.id);
}

module.exports = { createTask, getTaskOrFail, listTasks, updateTask, deleteTask };
