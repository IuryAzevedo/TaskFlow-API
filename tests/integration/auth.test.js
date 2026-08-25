const request = require('supertest');
const { createApp } = require('../../src/app');
const userRepository = require('../../src/repositories/userRepository');

const app = createApp();

beforeEach(() => {
  userRepository.clear();
});

describe('POST /api/auth/register', () => {
  it('registra um novo usuário e retorna um token', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Maria Silva',
      email: 'maria@exemplo.com',
      password: '123456',
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toEqual(expect.any(String));
    expect(res.body.data.user.email).toBe('maria@exemplo.com');
    expect(res.body.data.user.passwordHash).toBeUndefined();
  });

  it('retorna 400 quando o e-mail é inválido', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Maria Silva',
      email: 'email-invalido',
      password: '123456',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('retorna 409 ao tentar registrar e-mail já existente', async () => {
    const payload = { name: 'Maria', email: 'maria@exemplo.com', password: '123456' };
    await request(app).post('/api/auth/register').send(payload);
    const res = await request(app).post('/api/auth/register').send(payload);

    expect(res.status).toBe(409);
  });
});

describe('POST /api/auth/login', () => {
  beforeEach(async () => {
    await request(app).post('/api/auth/register').send({
      name: 'Maria Silva',
      email: 'maria@exemplo.com',
      password: '123456',
    });
  });

  it('autentica com credenciais corretas', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'maria@exemplo.com',
      password: '123456',
    });

    expect(res.status).toBe(200);
    expect(res.body.data.token).toEqual(expect.any(String));
  });

  it('retorna 401 com senha incorreta', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'maria@exemplo.com',
      password: 'senha-errada',
    });

    expect(res.status).toBe(401);
  });
});
