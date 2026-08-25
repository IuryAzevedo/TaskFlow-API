const request = require('supertest');
const { createApp } = require('../../src/app');
const userRepository = require('../../src/repositories/userRepository');
const taskRepository = require('../../src/repositories/taskRepository');

const app = createApp();

let token;

beforeEach(async () => {
  userRepository.clear();
  taskRepository.clear();

  const res = await request(app).post('/api/auth/register').send({
    name: 'Dev Teste',
    email: 'dev@exemplo.com',
    password: '123456',
  });

  token = res.body.data.token;
});

function authHeader() {
  return { Authorization: `Bearer ${token}` };
}

describe('Fluxo protegido por autenticação', () => {
  it('bloqueia acesso sem token', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(401);
  });

  it('bloqueia acesso com token inválido', async () => {
    const res = await request(app)
      .get('/api/tasks')
      .set('Authorization', 'Bearer token-invalido');
    expect(res.status).toBe(401);
  });
});

describe('CRUD de tarefas', () => {
  it('cria, lista, busca, atualiza e remove uma tarefa', async () => {
    // create
    const createRes = await request(app)
      .post('/api/tasks')
      .set(authHeader())
      .send({ title: 'Implementar API', priority: 'high' });

    expect(createRes.status).toBe(201);
    const taskId = createRes.body.data.id;

    // list
    const listRes = await request(app).get('/api/tasks').set(authHeader());
    expect(listRes.status).toBe(200);
    expect(listRes.body.count).toBe(1);

    // get one
    const getRes = await request(app).get(`/api/tasks/${taskId}`).set(authHeader());
    expect(getRes.status).toBe(200);
    expect(getRes.body.data.title).toBe('Implementar API');

    // update
    const updateRes = await request(app)
      .patch(`/api/tasks/${taskId}`)
      .set(authHeader())
      .send({ status: 'done' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.status).toBe('done');

    // delete
    const deleteRes = await request(app).delete(`/api/tasks/${taskId}`).set(authHeader());
    expect(deleteRes.status).toBe(204);

    const getAfterDelete = await request(app).get(`/api/tasks/${taskId}`).set(authHeader());
    expect(getAfterDelete.status).toBe(404);
  });

  it('retorna 400 ao criar tarefa sem título', async () => {
    const res = await request(app).post('/api/tasks').set(authHeader()).send({});
    expect(res.status).toBe(400);
  });

  it('ordena tarefas por prioridade via query param', async () => {
    await request(app).post('/api/tasks').set(authHeader()).send({ title: 'Baixa', priority: 'low' });
    await request(app).post('/api/tasks').set(authHeader()).send({ title: 'Alta', priority: 'high' });

    const res = await request(app).get('/api/tasks?sort=priority').set(authHeader());

    expect(res.body.data[0].priority).toBe('high');
    expect(res.body.data[1].priority).toBe('low');
  });

  it('não permite acessar tarefa de outro usuário', async () => {
    const createRes = await request(app)
      .post('/api/tasks')
      .set(authHeader())
      .send({ title: 'Tarefa privada' });
    const taskId = createRes.body.data.id;

    const otherUser = await request(app).post('/api/auth/register').send({
      name: 'Outro Dev',
      email: 'outro@exemplo.com',
      password: '123456',
    });
    const otherToken = otherUser.body.data.token;

    const res = await request(app)
      .get(`/api/tasks/${taskId}`)
      .set('Authorization', `Bearer ${otherToken}`);

    expect(res.status).toBe(404);
  });
});
