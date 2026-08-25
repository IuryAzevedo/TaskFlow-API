# Documentação da API

URL base local: `http://localhost:3000/api`

Todas as respostas seguem o formato:

```json
{
  "success": true,
  "data": { },
}
```

Em erros:

```json
{
  "success": false,
  "message": "Descrição do erro",
  "details": [{ "field": "email", "message": "Informe um e-mail válido." }]
}
```

---

## Autenticação

### POST /auth/register

Cria um novo usuário e retorna um token JWT.

**Body**

```json
{
  "name": "Maria Silva",
  "email": "maria@exemplo.com",
  "password": "123456"
}
```

**201 Created**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "b1e0...",
      "name": "Maria Silva",
      "email": "maria@exemplo.com",
      "createdAt": "2026-08-24T12:00:00.000Z"
    },
    "token": "eyJhbGciOi..."
  }
}
```

Erros possíveis: `400` (dados inválidos), `409` (e-mail já cadastrado).

### POST /auth/login

**Body**

```json
{ "email": "maria@exemplo.com", "password": "123456" }
```

**200 OK** — mesmo formato do registro. Erros possíveis: `400`, `401` (credenciais inválidas).

---

## Autenticação nas próximas rotas

Todas as rotas abaixo exigem o header:

```
Authorization: Bearer <token>
```

---

## Projetos

### POST /projects

```json
{ "name": "Website institucional", "description": "Redesign do site" }
```

→ `201 Created`

### GET /projects

Lista os projetos do usuário autenticado. → `200 OK`

### GET /projects/:id

→ `200 OK` ou `404 Not Found`

### DELETE /projects/:id

→ `204 No Content` ou `404 Not Found`

---

## Tarefas

### POST /tasks

```json
{
  "title": "Configurar CI/CD",
  "description": "Pipeline com GitHub Actions",
  "priority": "high",
  "projectId": "opcional"
}
```

→ `201 Created`

### GET /tasks

Lista as tarefas do usuário autenticado.

| Query param | Valores           | Efeito                                                             |
| ----------- | ------------------ | -------------------------------------------------------------------- |
| `sort`      | `priority` \| `date` | Ordena por prioridade (heap) ou por data de criação (merge sort)     |
| `search`    | texto livre         | Busca por título exato, via busca binária (case-insensitive)         |

Exemplos:

```
GET /api/tasks?sort=priority
GET /api/tasks?sort=date
GET /api/tasks?search=Configurar CI/CD
```

→ `200 OK`

### GET /tasks/:id

→ `200 OK` ou `404 Not Found`

### PATCH /tasks/:id

Atualiza qualquer subconjunto de campos (`title`, `description`, `priority`, `status`).

```json
{ "status": "done" }
```

→ `200 OK`

### DELETE /tasks/:id

→ `204 No Content` ou `404 Not Found`

---

## Healthcheck

### GET /health

→ `200 OK` — usado por orquestradores/monitoramento para checar se a API está viva.
