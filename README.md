# TaskFlow API

API REST em **Node.js + Express** para gerenciamento de tarefas e projetos, com
autenticação JWT, arquitetura em camadas e implementações próprias de algoritmos
e estruturas de dados aplicadas a funcionalidades reais da API.

Projeto criado como portfólio para vagas de **Desenvolvedor(a) Node.js Júnior**,
cobrindo na prática os requisitos técnicos mais comuns desse tipo de vaga:
JavaScript/Node.js, construção de APIs, lógica server-side, algoritmos e
estruturas de dados, e uso de Git/GitHub.

[![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](.github/workflows/ci.yml)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D18-339933?logo=node.js&logoColor=white)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## Índice

- [Sobre o projeto](#sobre-o-projeto)
- [Stack e tecnologias](#stack-e-tecnologias)
- [Arquitetura](#arquitetura)
- [Como rodar localmente](#como-rodar-localmente)
- [Rodando com Docker](#rodando-com-docker)
- [Testes](#testes)
- [Endpoints da API](#endpoints-da-api)
- [Exemplo de uso rápido (curl)](#exemplo-de-uso-rápido-curl)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Qualidade de código](#qualidade-de-código)
- [Roadmap / próximos passos](#roadmap--próximos-passos)
- [Licença](#licença)

---

## Sobre o projeto

O **TaskFlow** é uma API para criar contas, autenticar usuários e gerenciar
**projetos** e **tarefas** (com prioridade, status e histórico de alterações).
Cada usuário só enxerga seus próprios dados.

Além do CRUD básico, o projeto foi pensado para demonstrar fundamentos de
**algoritmos e estruturas de dados** (frequentemente cobrados em entrevistas
júnior) implementados **do zero** e usados em funcionalidades reais, não como
exercício isolado:

- 🔺 **Fila de prioridade (min-heap)** para ordenar tarefas por prioridade
- 🔀 **Merge sort** para ordenar tarefas por data
- 🔍 **Busca binária** para buscar tarefas por título
- 🔗 **Lista encadeada** para o histórico de alterações de cada tarefa

Veja os detalhes técnicos em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Stack e tecnologias

| Categoria | Tecnologias |
| --- | --- |
| Runtime | Node.js 18+ |
| Framework HTTP | Express 4 |
| Autenticação | JWT (`jsonwebtoken`) + `bcryptjs` |
| Validação | `express-validator` |
| Segurança | `helmet`, `cors` |
| Testes | `jest` + `supertest` |
| Qualidade | ESLint + Prettier |
| CI | GitHub Actions |
| Containerização | Docker + Docker Compose |

Persistência em memória por padrão (ideal para rodar e testar sem configurar
banco de dados). A camada de repositórios foi isolada exatamente para permitir
trocar por PostgreSQL, MongoDB etc. sem alterar regras de negócio — veja
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#por-que-armazenamento-em-memória).

## Arquitetura

```
routes → controllers → services → repositories → models
```

- **routes**: define endpoints e aplica middlewares (autenticação, validação)
- **controllers**: traduzem requisição/resposta HTTP, sem lógica de negócio
- **services**: regras de negócio puras (testáveis sem HTTP)
- **repositories**: abstração de acesso a dados
- **models**: entidades do domínio
- **algorithms**: implementações próprias de estruturas de dados/algoritmos

Detalhes completos das decisões de arquitetura em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Como rodar localmente

Pré-requisitos: **Node.js 18+** e **npm**.

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/taskflow-api.git
cd taskflow-api

# 2. Instale as dependências
npm install

# 3. Copie o arquivo de variáveis de ambiente
cp .env.example .env

# 4. Suba o servidor em modo desenvolvimento (com auto-reload)
npm run dev
```

A API estará disponível em `http://localhost:3000`. Teste rapidamente com:

```bash
curl http://localhost:3000/api/health
```

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Sobe o servidor com `nodemon` (auto-reload) |
| `npm start` | Sobe o servidor em modo produção |
| `npm test` | Roda toda a suíte de testes |
| `npm run test:watch` | Roda os testes em modo watch |
| `npm run test:coverage` | Roda os testes com relatório de cobertura |
| `npm run lint` | Analisa o código com ESLint |
| `npm run lint:fix` | Corrige automaticamente problemas de lint |
| `npm run format` | Formata o código com Prettier |

## Rodando com Docker

```bash
docker compose up --build
```

A API sobe em `http://localhost:3000`, com as variáveis de ambiente já
configuradas no `docker-compose.yml` (ajuste o `JWT_SECRET` antes de usar em
produção).

## Testes

O projeto tem **30 testes automatizados** (unitários + integração), cobrindo
autenticação, autorização, validação, CRUD de tarefas/projetos e todos os
algoritmos implementados.

```bash
npm test
```

```
Test Suites: 4 passed, 4 total
Tests:       30 passed, 30 total
```

- `tests/unit/` — testa `services/` e `algorithms/` isoladamente
- `tests/integration/` — testa os endpoints HTTP de ponta a ponta com `supertest`

## Endpoints da API

Documentação completa, com exemplos de request/response, em
[`docs/API.md`](docs/API.md). Resumo:

| Método | Rota | Descrição | Autenticado |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Cria um usuário e retorna um token | ❌ |
| POST | `/api/auth/login` | Autentica e retorna um token | ❌ |
| GET | `/api/projects` | Lista os projetos do usuário | ✅ |
| POST | `/api/projects` | Cria um projeto | ✅ |
| GET | `/api/projects/:id` | Busca um projeto | ✅ |
| DELETE | `/api/projects/:id` | Remove um projeto | ✅ |
| GET | `/api/tasks` | Lista tarefas (`?sort=priority\|date`, `?search=`) | ✅ |
| POST | `/api/tasks` | Cria uma tarefa | ✅ |
| GET | `/api/tasks/:id` | Busca uma tarefa | ✅ |
| PATCH | `/api/tasks/:id` | Atualiza uma tarefa | ✅ |
| DELETE | `/api/tasks/:id` | Remove uma tarefa | ✅ |
| GET | `/api/health` | Healthcheck | ❌ |

## Exemplo de uso rápido (curl)

```bash
# 1. Criar uma conta
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria Silva","email":"maria@exemplo.com","password":"123456"}'

# Copie o token retornado e use nos próximos comandos
TOKEN="cole_o_token_aqui"

# 2. Criar uma tarefa
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Estudar Node.js","priority":"high"}'

# 3. Listar tarefas ordenadas por prioridade
curl "http://localhost:3000/api/tasks?sort=priority" \
  -H "Authorization: Bearer $TOKEN"
```

## Estrutura de pastas

```
taskflow-api/
├── src/
│   ├── algorithms/       # binarySearch, mergeSort, priorityQueue, linkedList
│   ├── config/           # variáveis de ambiente
│   ├── controllers/      # camada HTTP
│   ├── middlewares/      # auth, validação, tratamento de erros
│   ├── models/           # entidades do domínio
│   ├── repositories/     # acesso a dados (em memória)
│   ├── routes/           # definição dos endpoints
│   ├── services/         # regras de negócio
│   ├── utils/            # ApiError, asyncHandler, logger, JWT
│   └── app.js            # configuração do Express (sem listen)
├── tests/
│   ├── unit/
│   └── integration/
├── docs/
│   ├── API.md
│   └── ARCHITECTURE.md
├── .github/workflows/ci.yml
├── Dockerfile
├── docker-compose.yml
├── server.js
└── package.json
```

## Qualidade de código

- **ESLint** (`eslint:recommended` + `eslint-config-prettier`) e **Prettier**
  configurados e sem warnings/erros.
- **CI no GitHub Actions**: a cada push/PR na branch `main`, o pipeline instala
  dependências, roda lint e executa a suíte completa de testes com cobertura,
  em Node 18 e 20.
- Camadas desacopladas (services não dependem de Express), o que facilita
  manutenção, testes e revisão de código em equipe.

## Roadmap / próximos passos

- [ ] Persistência real com PostgreSQL + Prisma
- [ ] Paginação nas listagens (`?page=&limit=`)
- [ ] Rate limiting nas rotas de autenticação
- [ ] Documentação OpenAPI/Swagger interativa
- [ ] Refresh tokens

## Licença

Este projeto está sob a licença MIT — veja [`LICENSE`](LICENSE) para mais detalhes.

---

<sub>Projeto desenvolvido como parte de um portfólio técnico para candidatura à
vaga de Desenvolvedor(a) Node.js Júnior.</sub>
