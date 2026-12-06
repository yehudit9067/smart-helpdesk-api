# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Smart Helpdesk API — a Node.js + Express REST API for managing helpdesk
categories and tickets. Data is stored in memory (no database).

## Stack

- Node.js with ES Modules (`"type": "module"` in `package.json`)
- Express 5
- Zod for request validation
- swagger-ui-express serving OpenAPI docs
- Environment variables loaded from `.env` (only `PORT` is used)

## Layered architecture

Requests flow in one direction only:

```
routes -> controller -> service -> repository
```

| Layer | Location | Responsibility |
|-------|----------|----------------|
| Routes | `src/routes/` | Map HTTP methods and paths to controller functions. Attach validation middleware. |
| Controllers | `src/controllers/` | HTTP only: read `req`, call the service, send the response. No business logic, no data access, **no try/catch**. |
| Services | `src/services/` | Business rules. Throw `AppError` for expected failures. Never touch `req`/`res`. |
| Repositories | `src/repositories/` | The only layer that reads or writes data. Never make business decisions. |
| Schemas | `src/schemas/` | Zod schemas for structural validation. |
| Middlewares | `src/middlewares/` | `validate`, `errorHandler`, generic 404 catcher. |

Rules:

- A controller must never import a repository directly.
- A repository must never import a service.
- A service must never depend on Express.
- Errors bubble up to `errorHandler`. Do not catch them in controllers.

## Validation

- Every endpoint that accepts a body **must** be validated with Zod through
  `validate(schema)` before it reaches the controller.
- Structural validation (types, lengths, enums, required fields) lives in
  `src/schemas/`.
- Business validation (does this referenced entity exist?) lives in the
  service, not in the schema.
- Unknown keys are stripped by Zod — do not rely on client-supplied fields
  that are not in the schema.
- Server-owned fields (`id`, `createdAt`, `status` on create) must be set by
  the server, never by the client.

## Error handling

- Expected errors use `AppError(message, statusCode)`.
- `errorHandler` returns a uniform JSON shape for all errors.
- Unknown routes return a generic 404 from the 404 catcher.
- Status codes in use: 200, 201, 204, 400 (validation), 404 (not found),
  409 (conflict).

## API documentation

`src/docs/openapi.json` describes the public API and is served at `/api-docs`.

**`openapi.json` must stay in sync with the code.** Any change to a route,
request body, response body, or status code must be reflected in
`src/docs/openapi.json` in the same change.

- One schema per shape. Do not reuse an input schema as a response schema or
  vice versa.
- Path parameters and status codes must match the routes exactly.
- All descriptions must be in English.

## Code style

- ES Modules, `import` / `export`.
- All text in code, comments, commit messages, and documentation is in English.
- Keep seed data and examples as obvious placeholders, never real content.

## Commands

- `npm run dev` — start the server with watch mode.
- `npm start` — start the server once.
