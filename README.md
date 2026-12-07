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
- Netlify for application hosting (free tier for early commercial pilots)
- Neon Free for managed PostgreSQL

The original static prototype remains at index.html as a product reference. It uses local sample data and is not connected to this application database.

## Free-first deployment

The intended initial hosting setup is Netlify Free + Neon Free. Both have usage limits; this is suitable for development, demos, and small early pilots, not a guaranteed production service level.

### 1. Create the database

1. Create a free project at https://neon.com.
2. Create a PostgreSQL database named lumen_ops.
3. Copy the pooled connection string from Neon. Use the connection string with SSL enabled (Neon normally supplies sslmode=require).
4. Keep the connection string private.

Neon Free currently includes limited compute and storage. Monitor usage and export backups regularly before onboarding real customer data.

### 2. Connect the application to Netlify

1. Create a free account at https://www.netlify.com.
2. In Netlify, choose Add new project > Import an existing project.
3. Connect GitHub and select okanumegracious-png/lumen-ops.
4. Select the foundation/tenant-auth-approval branch for the current foundation preview. Do not promote it to production until the release review is complete.
5. Use the repository root as the base directory and let Netlify detect Next.js. The netlify.toml file sets the build command.
6. Add the environment variables below in the Netlify site settings before deploying.

Netlify Free permits commercial projects but has a hard monthly credit limit. Sites pause when the included credits are exhausted; auto-recharge is not available on Free. Review current limits at https://www.netlify.com/pricing/.

### 3. Configure environment variables

Set these in Netlify for the deploy context:

- DATABASE_URL: Neon pooled PostgreSQL connection string
- BOOTSTRAP_ADMIN_EMAIL: email address for the initial Lumen platform administrator
- BOOTSTRAP_ADMIN_PASSWORD: unique password with at least 14 characters
- APP_URL: the deployed Netlify site URL, including https://

Do not commit real secrets to GitHub. After the first successful deployment and database migration, run the one-time seed command from a secure environment with the same database and bootstrap administrator variables: npm run db:seed. Do not run prisma db push against a deployed database.

### 4. Database migrations and first admin

The deployment must run `npx prisma migrate deploy` before the application is used. The initial administrator is created by `npm run db:seed`. Do not expose the seed command as a public endpoint.

### 5. Local setup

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

## Alternative hosting

A paid Render Blueprint is retained in render.yaml for a possible later migration. It is not approved and must not be applied as part of the free-first setup. No Render resources are required for the current deployment path.
