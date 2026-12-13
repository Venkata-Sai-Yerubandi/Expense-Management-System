# Repository workspace

This repository is a two-part Expense Management application:

- `BackEnd/` is a Node.js/CommonJS package intended to use Express 5, Mongoose, CORS, and dotenv.
- `FrontEnd/` is present but currently empty.

The backend is only partially scaffolded: `BackEnd/package.json` declares dependencies and the entry point as `index.js`, but `index.js` and application modules have not been created yet.

# Working directory and setup

Run backend commands from `BackEnd/`:

```powershell
cd BackEnd
npm install
```

Copy or set environment variables in `BackEnd/.env`. The application configuration is currently expected to provide:

- `PORT` for the HTTP listener
- `MONGO_URI` for the MongoDB connection

Do not commit real database credentials or other secrets.

# Build and test commands

There is no build step currently configured.

From `BackEnd/`:

```powershell
npm test
node index.js
```

`npm test` is not implemented: the package script currently exits with `Error: no test specified`. No lint script, test framework, or single-test command exists yet.

# Backend architecture

The package metadata identifies `BackEnd/index.js` as the server entry point. When implementing the server, keep Express startup, middleware setup, MongoDB connection setup, route mounting, and application error handling understandable in that entry point unless the codebase grows enough to justify dedicated modules.

The intended runtime stack is:

- Express for HTTP routing
- Mongoose for MongoDB models and queries
- CORS for cross-origin frontend requests
- dotenv for environment loading

Use CommonJS module syntax (`require`/`module.exports`) to match `"type": "commonjs"` in `package.json`.

# Conventions

- Place backend implementation under `BackEnd/`; keep frontend files under `FrontEnd/`.
- Preserve the existing `PORT` and `MONGO_URI` environment variable names.
- Because frontend code is not yet present, do not assume a specific frontend framework or API client structure until it is initialized.
- Do not add dependencies or replace package manager files without updating `BackEnd/package.json` and `BackEnd/package-lock.json` together.
