# Northflank preview deployment

This guide deploys the Lumen Ops application to the existing Northflank project named **Default**. It is a preview deployment only.

## Source

- Repository: `okanumegracious-png/lumen-ops`
- Branch: `deploy/northflank-preview`
- Base application code: `foundation/tenant-auth-approval`
- Build method: Dockerfile at the repository root
- Container port: `3000`
- Start command: supplied by the Dockerfile

Do not deploy `main` for this preview.

## Resources in the existing Default project

Create one private PostgreSQL addon named `lumen-preview-db` and one combined/container service named `lumen-ops-preview`. Keep the database private to the project. Do not enable public database access.

Use a supported PostgreSQL version (15 or newer) and enable TLS if offered. Use the internal connection details supplied by Northflank for services in the same project.

## Service environment variables

Configure these as Northflank secrets/environment variables on the service:

- `DATABASE_URL`: PostgreSQL connection string for the preview database.
- `DIRECT_URL`: direct PostgreSQL connection string for the same preview database. The current Prisma schema requires this variable. If Northflank supplies only one internal connection string, use that same value for both.
- `APP_URL`: the public HTTPS URL assigned to this preview service.
- `BOOTSTRAP_ADMIN_EMAIL`: initial platform administrator email.
- `BOOTSTRAP_ADMIN_PASSWORD`: strong, unique password of at least 14 characters.

Do not commit credentials or paste connection strings into GitHub issues, pull requests, or chat. Set the values in Northflank's secret/environment-variable interface.

## Build and runtime

The Dockerfile installs dependencies, generates the Prisma client, and builds the Next.js application. At container startup it runs `prisma migrate deploy` against the configured preview database, then starts Next.js on port 3000 and binds to `0.0.0.0`.

Set the service's exposed/public HTTP port to **3000**. Configure the health check path as `/api/health` and use HTTP.

The health endpoint checks database connectivity and returns HTTP 503 when the database is unavailable.

## First administrator

The Dockerfile does not automatically seed an administrator. After the preview database has been created and migrations have succeeded, run the repository seed command once as a controlled one-off task using the same image and environment:

```sh
npm run db:seed
```

Do not expose the seed command as a public route. Do not run it repeatedly unless the seed implementation has been verified as safely idempotent.

## Preview-only safety

- Never point either database URL at a production database.
- Do not deploy this branch to a production environment.
- Do not run migrations against an existing database without confirming its identity and backup status.
- Before any production release, verify authentication, company approval, site/service workflows, projects/tasks, and cross-company isolation with two separate approved test accounts.
