const { v4: uuid } = require('uuid');
const { LinkedList } = require('../algorithms/linkedList');

const PRIORITY_WEIGHT = {
  low: 3,
  medium: 2,
  high: 1, // menor número = maior prioridade (usado na PriorityQueue / min-heap)
};

const STATUS_VALUES = ['pending', 'in_progress', 'done'];

class Task {
  constructor({ title, description = '', priority = 'medium', ownerId, projectId = null }) {
    this.id = uuid();
    this.title = title;
    this.description = description;
    this.priority = priority; // 'low' | 'medium' | 'high'
    this.status = 'pending'; // 'pending' | 'in_progress' | 'done'
    this.ownerId = ownerId;
    this.projectId = projectId;
    this.createdAt = new Date().toISOString();
    this.updatedAt = this.createdAt;

    // histórico de alterações (audit trail) — estrutura de dados própria
    this.history = new LinkedList();
    this.history.append({ event: 'created', at: this.createdAt });
  }

  get priorityWeight() {
    return PRIORITY_WEIGHT[this.priority] ?? PRIORITY_WEIGHT.medium;
  }

  update(changes) {
    Object.assign(this, changes, { updatedAt: new Date().toISOString() });
    this.history.append({ event: 'updated', at: this.updatedAt, changes });
    return this;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      priority: this.priority,
      status: this.status,
      ownerId: this.ownerId,
      projectId: this.projectId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      history: this.history.toArray(),
    };
  }
}

module.exports = { Task, PRIORITY_WEIGHT, STATUS_VALUES };
