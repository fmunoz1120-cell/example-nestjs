# AGENTS.md

## Commands

| Task | Command |
|---|---|
| Install | `yarn install` |
| Dev server | `yarn start:dev` (watch mode, sets `NODE_ENV=development`) |
| Build | `yarn build` |
| Prod | `yarn start:prod` (sets `NODE_ENV=production`, runs from `dist/`) |
| Lint | `yarn lint` (eslint --fix) |
| Format | `yarn format` (prettier, singleQuote, trailingComma: all) |
| Unit tests | `yarn test` (Jest, matches `src/**/*.spec.ts`) |
| E2E tests | `yarn test:e2e` (Jest, matches `test/**/*.e2e-spec.ts`) |

**Note**: Uses `yarn`, not npm. Dev server uses `cross-env` to set `NODE_ENV`.

## Environment

- `.env` is gitignored — copy from `.env` example or create manually for local dev
- DB: PostgreSQL via TypeORM (`synchronize: false`, no se sincroniza automáticamente)
- Default port: `3001` (not 3000)
- CORS origin: `URL_FRONTEND` env var (default `http://localhost:3000`)

## Architecture

**Entry point**: `src/main.ts` — bootstraps AppModule, registers global pipes, filters, CORS.

**Modules** (all in `src/`):
- `auth/` — JWT login, `@Public()` decorator to skip auth on routes
- `users/` — user accounts + roles (User, UserRole entities)
- `persons/` — persons + workarea history tracking
- `workarea/` — work area management
- `rols/` — role management
- `common/` — shared audit entity, db column dictionary, timezone interceptor (currently commented out)

**Key global setup** (`src/main.ts`):
- `ValidationPipe` with `whitelist: true`, `forbidNonWhitelisted: true`, `transform: true` — DTOs are strict; extra fields cause errors
- `TypeOrmExceptionFilter` — translates Postgres errors (unique violations, FK violations) to human-readable Spanish messages
- `AuthGuard` applied globally via `APP_GUARD` — requires JWT in `Authorization: Bearer` header or `access_token` cookie
- Use `@Public()` decorator on controllers/methods to bypass auth

## Database

- TypeORM entities: `src/**/*.entity.ts`
- Migration datasource: `src/data-source.ts` (uses `src/config.ts` for DB credentials)
- `src/db.ts` is deprecated (raw pg pool, export commented out) — ignore it
- No migrations directory exists yet; if adding migrations, create `src/migrations/`

## Testing

- Unit tests: colocated in `src/` as `*.spec.ts` (only `app.controller.spec.ts` exists)
- E2E tests: `test/app.e2e-spec.ts` — boots full AppModule, requires running DB
- E2E config: `test/jest-e2e.json`

## Style

- Prettier: `singleQuote: true`, `trailingComma: "all"`
- TypeScript: `strictNullChecks: true`, `noImplicitAny: false`, `moduleResolution: "nodenext"`
- DTOs use `class-validator` + `class-transformer`
