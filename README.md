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
- Netlify for application hosting
- Neon Free for managed PostgreSQL

The original static prototype remains at index.html as a product reference. It uses local sample data and is not connected to this application database.

## Free-first deployment

The intended initial hosting setup is Netlify Free + Neon Free. Netlify permits commercial projects on its Free plan, but includes a hard monthly allowance of 300 credits. Production deployments, compute, bandwidth, and requests consume credits. When the allowance is exhausted, projects pause until the next monthly cycle. This is suitable for development, demos, and small early pilots, not a guaranteed production service level. Review current limits at https://www.netlify.com/pricing/.

Neon Free currently includes 1 GB storage per project, 100 compute-hours per month, and 5 GB public network transfer per project. Compute scales to zero after inactivity. Monitor usage and export backups regularly before onboarding real customer data. See https://neon.com/pricing.

### 1. Create the database

1. Create a free project at https://neon.com.
2. Create a PostgreSQL database named lumen_ops.
3. Copy the pooled connection string from Neon. Use the connection string with SSL enabled (Neon normally supplies sslmode=require).
4. Keep the connection string private.

### 2. Connect the application to Netlify

1. Create a free account at https://www.netlify.com.
2. Choose Add new project > Import an existing project.
3. Connect GitHub and select okanumegracious-png/lumen-ops.
4. Select foundation/tenant-auth-approval as the production branch for the initial foundation release. Do not promote it until the release review is complete.
5. Use the repository root as the base directory. Netlify automatically detects Next.js and installs its Next.js runtime.
6. Add the environment variables below in the Netlify site settings before deploying.

The netlify.toml configuration runs Prisma migrations during production builds only. Deploy previews run the app build without applying production migrations. Configure a separate Neon branch and preview DATABASE_URL before using deploy previews for database-backed testing.

### 3. Configure environment variables

Set these in Netlify for the Production deploy context:

- DATABASE_URL: Neon pooled PostgreSQL connection string (host includes `-pooler`)
- DIRECT_URL: Neon direct, non-pooled PostgreSQL connection string for Prisma migrations
- BOOTSTRAP_ADMIN_EMAIL: email address for the initial Lumen platform administrator
- BOOTSTRAP_ADMIN_PASSWORD: unique password with at least 14 characters
- APP_URL: the deployed Netlify site URL, including https://

Do not commit real secrets to GitHub or send them in chat.

### 4. Create the initial platform administrator

After the first successful production deployment has applied migrations, run the one-time seed command from a trusted local environment with the production DATABASE_URL and bootstrap administrator variables configured:

```bash
npm run db:seed
```

The seed command provisions the initial platform administrator. It should be run once, not exposed as a public endpoint. Never run `prisma db push` against a deployed database.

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

## Deferred paid hosting option

A paid Render Blueprint is retained in render.yaml for a possible later migration. It is not approved and must not be applied as part of the free-first setup. No Render resources are required for the current deployment path.

## Account-owned projects and tasks

The account workspace includes private Projects and Tasks. Each record stores both `ownerId` and `companyId`. Project and task API handlers derive both values from the authenticated server session; browser-supplied ownership values are never trusted. All list, create, update and delete operations are scoped to the current owner. Tasks may only be attached to a project owned by the same account.

Users can edit their name and email under `/profile`, and change their password after confirming the current password. Project and task status badges are full-size keyboard-accessible buttons; clicking anywhere on a badge advances its status.

Company registration remains approval-based. A new user signs up with company details, email and password. The platform administrator must approve the company before the user can enter the operational workspace.
