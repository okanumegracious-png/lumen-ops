# Lumen Ops

Solar service operations for commercial solar companies. Nigeria-first SaaS for managing customer sites, service alerts, technician coordination, and maintenance commitments.

## Access model

Company registration is approval-based. Registration creates a pending company and its initial owner account. Pending, rejected, or suspended companies cannot access operational workspaces. A Lumen platform administrator reviews applications.

## Stack

- Next.js 15 App Router and TypeScript
- PostgreSQL with Prisma 6
- bcrypt password hashing
- Database-backed opaque session tokens stored as SHA-256 hashes in HTTP-only cookies
- Company-scoped relational records
- Render web service and managed PostgreSQL

The original static prototype remains at index.html as a product reference. It uses local sample data and is not connected to this application database.

## Local setup

1. Install Node.js 20.9+ and PostgreSQL 15+.
2. Copy .env.example to .env and configure DATABASE_URL, BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_PASSWORD, and APP_URL.
3. Run npm install.
4. Run npx prisma generate.
5. Run npx prisma migrate dev --name initial.
6. Run npm run db:seed to provision the platform administrator.
7. Run npm run dev.

## Initial routes

- /register: company application intake
- /login: approved company and platform administrator sign-in
- /admin: platform company approval queue
- /dashboard: tenant-scoped operations overview
- /sites: tenant-scoped site register and create workflow
- /api/sites: company-scoped site listing and creation API
- /api/health: database readiness check

## Tenant isolation

Operational entities carry companyId. Server-side requests must derive companyId from the authenticated session, never client-supplied data. Every tenant query and mutation must include that companyId. Only the PLATFORM_ADMIN role may access cross-tenant administration. Never expose Prisma models directly to clients.

## Release status

This first foundation establishes the app shell, relational schema, company application intake, login/session foundation, administrator bootstrap, and health endpoint. The full alert and ticket workflows, technician management, telemetry ingestion, audit logs, password reset, email notifications, automated tests, and billing remain to be implemented. The static prototype's simulated telemetry and dispatch are not production functionality.

## Render deployment

The Render Blueprint in render.yaml defines a Frankfurt web service and a separate managed PostgreSQL database. The service runs Prisma migrations before starting. BOOTSTRAP_ADMIN_EMAIL and BOOTSTRAP_ADMIN_PASSWORD must be supplied as secrets during the first Render sync. The administrator seed is run once from the Render Shell with `npm run db:seed` after the first successful deployment. Never use prisma db push against production.

The current Blueprint uses a Starter web service and Basic 256 MB PostgreSQL. Review Render's current pricing before approving resource creation. Automatic deploys are disabled until the initial release is verified.
