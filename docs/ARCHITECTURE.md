# Arquitetura e decisões de projeto

## Visão geral

```
Cliente HTTP
    │
    ▼
routes/          → define os endpoints e aplica middlewares (auth, validação)
    │
    ▼
controllers/     → traduz req/res em chamadas de serviço; não tem lógica de negócio
    │
    ▼
services/        → contém as regras de negócio; não conhece Express nem HTTP
    │
    ▼
repositories/    → abstrai o armazenamento de dados
    │
    ▼
models/          → entidades do domínio (User, Project, Task)
```

Essa separação em camadas segue o princípio de responsabilidade única e facilita
testes unitários isolados (é possível testar `services/` sem subir um servidor HTTP,
como feito em `tests/unit/taskService.test.js`).

## Por que armazenamento em memória?

O objetivo deste projeto é demonstrar domínio de **Node.js, Express, arquitetura de
API, algoritmos e boas práticas** — não a integração com um SGBD específico. Por isso,
optei por repositórios em memória (`Map`), mas isolados atrás de uma interface
simples (`findById`, `create`, `findAllByOwner`...).

Migrar para um banco real (ex.: PostgreSQL com Prisma, ou MongoDB com Mongoose)
significa apenas reescrever os arquivos em `src/repositories/`, sem tocar em
`controllers/` ou `services/`.

## Algoritmos e estruturas de dados aplicados

A vaga pede "bom entendimento sobre algoritmos básicos e estruturas de dados".
Em vez de deixar isso apenas no currículo, o projeto usa essas estruturas em
funcionalidades reais da API:

| Estrutura / Algoritmo | Onde é usado | Complexidade |
| --- | --- | --- |
| **Min-heap (fila de prioridade)** | `GET /api/tasks?sort=priority` | Inserção/remoção O(log n) |
| **Merge sort** | `GET /api/tasks?sort=date` | O(n log n), estável |
| **Busca binária** | `GET /api/tasks?search=...` | O(log n) |
| **Lista encadeada** | Histórico de alterações (`task.history`) | Inserção O(1) no fim |

Todas essas implementações estão em `src/algorithms/` e possuem testes unitários
próprios em `tests/unit/algorithms.test.js`, sem depender de nenhuma lib externa.

## Tratamento de erros

Erros "esperados" (validação, não encontrado, não autorizado, conflito) são
lançados como instâncias de `ApiError` (`src/utils/ApiError.js`) e capturados
pelo middleware global `errorHandler`. Erros inesperados (bugs) são logados e
respondidos de forma genérica, para não vazar detalhes internos da aplicação.

## Autenticação

JWT stateless: o token carrega `sub` (id do usuário) e `email`, assinado com
`JWT_SECRET`. Senhas nunca são armazenadas em texto puro — usamos `bcryptjs`
com salt de 10 rounds. O modelo `User.toPublicJSON()` garante que o hash da
senha nunca é serializado nas respostas da API.

## Testes

- **Unitários**: testam `services/` e `algorithms/` isoladamente, sem HTTP.
- **Integração**: usam `supertest` para simular requisições HTTP reais contra
  o `app` do Express (sem precisar subir uma porta), cobrindo autenticação,
  validação, autorização (usuário só vê suas próprias tarefas) e o fluxo
  completo de CRUD.

## Possíveis evoluções

- Trocar repositórios em memória por Prisma + PostgreSQL.
- Adicionar paginação (`?page=&limit=`) nas listagens.
- Adicionar rate limiting (`express-rate-limit`) nas rotas de autenticação.
- Adicionar Swagger/OpenAPI gerado automaticamente a partir dos validadores.
