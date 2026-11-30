# School API

NestJS 12 + TypeORM + SQLite + Swagger. CRUD for `Etudiant`, `Cours` and `CoursEtudiant`.

## Run it

Requires Node.js 22.13+ to run the app, and **24.9+ to run the tests** (Jest needs it to load NestJS 12).

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env  (optional, defaults match)
npm run start:dev
```

- Swagger UI: http://localhost:3000/api/docs
- OpenAPI JSON: http://localhost:3000/api/docs-json
- Database: `data/school.sqlite`, created automatically on first start

Other commands: `npm test` (end-to-end tests, in-memory database), `npm run build`,
`npm run start:prod`, `npm run lint`.

## Model

```
Etudiant  1 ---- *  CoursEtudiant (date)  * ---- 1  Cours
```

| Table | Columns |
|---|---|
| `etudiant` | id, nom, prenom, email (unique) |
| `cours` | id, code (unique), titre, description (optional) |
| `cours_etudiant` | id, date, etudiantId (FK), coursId (FK), unique (etudiantId, coursId) |

## Structure

```
src/
├── main.ts                 startup
├── app.module.ts           root module, global validation and error filter
├── app.setup.ts            /api prefix and Swagger
├── common/                 shared filter and transform
├── database/               TypeORM config, CLI data source, migrations
├── etudiants/              entity, DTOs, service, controller, module
├── cours/                  same layout
└── cours-etudiants/        same layout
test/app.e2e-spec.ts        end-to-end tests
```

Request flow: Controller (HTTP) → ValidationPipe checks the DTO → Service (logic) → Repository → SQLite.

## Build it step by step

### 1. Create the project

```bash
npx @nestjs/cli new school-api --type cjs
cd school-api
npm install @nestjs/typeorm typeorm better-sqlite3@^12 @nestjs/config @nestjs/swagger class-validator class-transformer
npm install -D @types/better-sqlite3
```

### 2. Generate the three modules

```bash
npx nest g resource etudiants --no-spec
npx nest g resource cours --no-spec
npx nest g resource cours-etudiants --no-spec
```

Choose **REST API** and **yes** for CRUD entry points. This gives you the skeleton;
the files in this project are the completed versions (class names may differ slightly
from the generated ones).

### 3. Write the entities

The many-to-many becomes two relations around an association entity:

- `Etudiant`: `@OneToMany` to `CoursEtudiant`
- `Cours`: `@OneToMany` to `CoursEtudiant`
- `CoursEtudiant`: two `@ManyToOne`, plus the `date` column

`@ManyToMany` is not used because it cannot hold extra columns such as `date`.

### 4. Connect the database

`database/typeorm.config.ts` holds the configuration, and `database/database.module.ts`
loads it. `synchronize` is off: migrations manage the schema and run at startup.

After changing an entity:

```bash
npm run typeorm -- migration:generate src/database/migrations/DescribeTheChange
```

Then import the new class in `typeorm.config.ts`, add it to `migrations`, and restart.
Use `npm run migration:revert` to undo the last migration.

### 5. Add DTOs and validation

Create DTOs use `class-validator`. Update DTOs use `PartialType`. The global
`ValidationPipe` rejects unknown or invalid fields.

### 6. Write services and controllers

Services use the TypeORM repository and throw `NotFoundException`.
`CoursEtudiantsService` reuses the two other services to check that the student and
course exist, which is why their modules `export` them.

### 7. Add Swagger and test

`app.setup.ts` builds the documentation; `@Api...` decorators describe it.
Open `/api/docs` and use **Try it out** in this order:

1. `POST /api/etudiants`
   ```json
   { "nom": "Ben Ali", "prenom": "Amira", "email": "amira@example.com" }
   ```
2. `POST /api/cours`
   ```json
   { "code": "INF101", "titre": "Bases de données" }
   ```
3. `POST /api/cours-etudiants` (use the ids returned above)
   ```json
   { "etudiantId": 1, "coursId": 1, "date": "2026-11-30" }
   ```
4. `GET /api/etudiants/1` returns the student with their courses.

## Endpoints

Each of `/api/etudiants`, `/api/cours` and `/api/cours-etudiants` provides:

| Method | Path | Action | Success |
|---|---|---|---|
| POST | `/` | create | 201 |
| GET | `/` | list | 200 |
| GET | `/:id` | read one | 200 |
| PATCH | `/:id` | partial update | 200 |
| DELETE | `/:id` | delete | 204 |

Errors: **400** invalid data, **404** not found, **409** duplicate.

## Design choices

- A student can be enrolled **once** per course. To allow repeats (for example on
  different dates), add `date` to the `@Unique` constraint and generate a migration.
- Deleting a student or a course also deletes the related enrollments.
- Lists are not paginated and there is no authentication.
