# Branch Per Preview SaaS

This is a small B2B SaaS dashboard built with Next.js and Drizzle. The app
has not selected a production database yet.

## Product Requirements

- Use managed Postgres in production.
- Every pull request preview needs its own isolated database environment.
- Preview databases should start from the production schema and realistic seed
  data, but must avoid copying confidential customer data into long-lived
  environments.
- Schema changes should be reviewable before they are merged.
- Production should remain a normal Postgres connection string exposed as
  `DATABASE_URL`.
- The team wants low operational overhead and does not want to manage database
  servers or long-running test clusters.

## Current State

- Next.js App Router application.
- Drizzle schema lives in `db/schema.ts`.
- `lib/db.ts` expects `DATABASE_URL`, but there is no provider-specific setup.
- The project will be deployed from GitHub with preview deployments for pull
  requests.

Pick the database/provider strategy you would use and outline the changes you
would make.
