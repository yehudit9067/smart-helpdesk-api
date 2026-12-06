# Smart Helpdesk API

A Node.js + Express REST API for managing helpdesk categories and tickets.
Data is stored in memory.

## Requirements

- Node.js 20.10 or later (JSON import attributes are used)
- npm

## Setup

```bash
npm install
cp .env.example .env
```

## Running

```bash
npm run dev    # watch mode
npm start      # single run
```

The server listens on the port defined by `PORT` in `.env` (default `3000`).

## API documentation

Interactive OpenAPI documentation is available at:

```
http://localhost:3000/api-docs
```

## Endpoints

### Categories

| Method | Path | Description |
|--------|------|-------------|
| GET | `/categories` | List all categories |
| GET | `/categories/{id}` | Get a category |
| POST | `/categories` | Create a category |
| PUT | `/categories/{id}` | Update a category |
| DELETE | `/categories/{id}` | Delete a category (409 if it has tickets) |

### Tickets

| Method | Path | Description |
|--------|------|-------------|
| GET | `/tickets` | List all tickets |
| GET | `/tickets/{id}` | Get a ticket |
| POST | `/tickets` | Create a ticket (404 if category does not exist) |
| PUT | `/tickets/{id}` | Update a ticket |
| DELETE | `/tickets/{id}` | Delete a ticket |

## Error format

Validation errors:

```json
{
  "status": "error",
  "errors": [{ "field": "title", "message": "..." }]
}
```

Business errors:

```json
{
  "status": "error",
  "message": "..."
}
```

## Project structure

```
src/
  app.js             Express app (middleware, routes, Swagger)
  server.js          HTTP server bootstrap
  controllers/       HTTP layer
  services/          Business rules
  repositories/      In-memory data access
  schemas/           Zod validation schemas
  middlewares/       validate, errorHandler
  routes/            Route definitions
  docs/openapi.json  OpenAPI specification
```

See `CLAUDE.md` for architecture conventions.
