const taskRepository = require('../../src/repositories/taskRepository');
const taskService = require('../../src/services/taskService');

const OWNER_ID = 'owner-1';

beforeEach(() => {
  taskRepository.clear();
});

describe('taskService', () => {
  it('cria uma tarefa com valores padrão', () => {
    const task = taskService.createTask({ title: 'Estudar Node.js', ownerId: OWNER_ID });

    expect(task.title).toBe('Estudar Node.js');
    expect(task.priority).toBe('medium');
    expect(task.status).toBe('pending');
    expect(task.history.toArray()).toHaveLength(1);
  });

  it('lista apenas tarefas do dono informado', () => {
    taskService.createTask({ title: 'Tarefa A', ownerId: OWNER_ID });
    taskService.createTask({ title: 'Tarefa B', ownerId: 'outro-usuario' });

    const tasks = taskService.listTasks(OWNER_ID);

    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe('Tarefa A');
  });

  it('ordena por prioridade (high antes de medium antes de low)', () => {
    taskService.createTask({ title: 'Baixa', ownerId: OWNER_ID, priority: 'low' });
    taskService.createTask({ title: 'Alta', ownerId: OWNER_ID, priority: 'high' });
    taskService.createTask({ title: 'Media', ownerId: OWNER_ID, priority: 'medium' });

    const tasks = taskService.listTasks(OWNER_ID, { sort: 'priority' });

    expect(tasks.map((t) => t.priority)).toEqual(['high', 'medium', 'low']);
  });

  it('busca uma tarefa pelo título exato (case-insensitive)', () => {
    taskService.createTask({ title: 'Aprender Docker', ownerId: OWNER_ID });
    taskService.createTask({ title: 'Estudar Algoritmos', ownerId: OWNER_ID });

    const results = taskService.listTasks(OWNER_ID, { search: 'estudar algoritmos' });

    expect(results).toHaveLength(1);
    expect(results[0].title).toBe('Estudar Algoritmos');
  });

  it('retorna array vazio quando a busca não encontra nada', () => {
    taskService.createTask({ title: 'Aprender Docker', ownerId: OWNER_ID });
    const results = taskService.listTasks(OWNER_ID, { search: 'inexistente' });
    expect(results).toEqual([]);
  });

  it('atualiza uma tarefa e registra no histórico', () => {
    const created = taskService.createTask({ title: 'Tarefa', ownerId: OWNER_ID });
    const updated = taskService.updateTask(created.id, OWNER_ID, { status: 'done' });

    expect(updated.status).toBe('done');
    expect(updated.history.toArray()).toHaveLength(2);
  });

  it('lança erro 404 ao tentar acessar tarefa de outro usuário', () => {
    const created = taskService.createTask({ title: 'Tarefa', ownerId: OWNER_ID });

    expect(() => taskService.getTaskOrFail(created.id, 'outro-usuario')).toThrow(
      'Tarefa não encontrada.'
    );
  });

  it('remove uma tarefa existente', () => {
    const created = taskService.createTask({ title: 'Tarefa', ownerId: OWNER_ID });
    taskService.deleteTask(created.id, OWNER_ID);

    expect(() => taskService.getTaskOrFail(created.id, OWNER_ID)).toThrow();
  });
});
