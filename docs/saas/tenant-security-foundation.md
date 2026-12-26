# Phase 4 — Tenant security foundation (design gate)

Status: design-only branch. This document is not an applied migration and does not authorize production changes.

## Audit snapshot

Audited against the connected SlateLane Supabase project on 2026-12-27.

- No public organization, tenant, workspace, or general user-membership tables were found. The only membership-named tables are for email-pilot operations and are unrelated to SaaS tenancy.
- The public schema query returned no RLS policies.
- Public-table grants currently show 910 privileges for `service_role`; no table privileges were returned for `anon` or `authenticated`.
- The Supabase security advisor reports public tables with RLS enabled but no policies, eight functions with mutable `search_path`, and `pg_trgm` / `pg_net` extensions in `public`.
- The eight flagged functions are currently `SECURITY INVOKER`. The search-path warning is still worth reviewing, but do not change signatures or behavior without checking each caller and migration history.
- Workspace authentication uses the `@supabase/ssr` client with the publishable/anon key and checks `auth.getUser()` in the authenticated workspace layout. No customer workspace data query should be added until membership authorization exists.

These findings describe the inspected project at the time of audit; they are not a substitute for a deployment-specific recheck.

## Non-negotiable isolation boundaries

1. Do not add customer-facing policies or grants to the existing shared operational tables (`carriers`, `leads`, Motus ingestion, email safety, outreach, onboarding, loads, or trucks) as part of the first tenancy release.
2. Do not use the service-role client from customer workspace routes, Server Actions, or route handlers. Service-role credentials bypass RLS and remain restricted to trusted internal server workflows.
3. Do not trust `user_metadata`, form fields, client-supplied organization IDs, or email-domain matching to grant roles or tenant membership.
4. Keep customer-created records in dedicated SaaS tables with an explicit `organization_id` and membership-based authorization.
5. Keep all changes preview-only until cross-tenant isolation tests and a reviewed rollout plan pass.

## Proposed first tenancy model

Create a minimal, separate SaaS tenancy model:

- `saas.organizations`: organization identity, display name, lifecycle status, created timestamp.
- `saas.organization_memberships`: organization ID, Supabase Auth user ID, role, membership status, invited/accepted timestamps, and unique (organization_id, user_id).
- Roles: `owner`, `admin`, `member`, `viewer`; only a trusted server-side invitation/acceptance flow may create or change privileged membership.
- Organization creation and initial owner assignment must happen atomically in a server-controlled flow. Public sign-up alone must never create an arbitrary privileged membership.
- Use `app_metadata` only if role claims are later introduced; membership rows remain the authoritative source and token claims must not be assumed fresh.
- Keep this schema unexposed if the Data API does not need it. If exposed later, grant only the minimum required privileges and implement RLS before enabling access.

The `saas` schema and table names are a proposal, not yet created in the database. Confirm the naming and lifecycle requirements before generating an executable migration.

## RLS and authorization requirements

- Enable RLS on every customer-owned SaaS table.
- A user's organization scope must be derived from their authenticated membership row, never from a request parameter alone.
- Read policies must require an active membership for the row's `organization_id`.
- Insert policies must require the authenticated user to be an active member and must prevent assigning a different tenant.
- Update policies must include both `USING` and `WITH CHECK` so a row cannot be moved between organizations.
- Delete and membership-management privileges must be role-specific and default-deny.
- Membership self-read may be allowed for the current user; membership writes must be restricted to trusted invitation/administration operations.
- Test with at least two organizations and two users per organization, including anonymous, unauthenticated, suspended, removed, and cross-tenant attempts.

Avoid broad `TO authenticated` policies without a tenant predicate. Avoid `SECURITY DEFINER` helpers unless a reviewed requirement proves they are necessary; if used, place them outside exposed schemas, pin `search_path`, check `auth.uid()` inside the function, and restrict EXECUTE grants.

## Application changes required before customer data access

1. Keep the SSR client publishable-key-only.
2. Keep the service-role helper out of workspace imports; add static checks or tests to prevent customer route modules from importing it.
3. Preserve passwords exactly; trim email/name fields only. Add regression tests for passwords with leading/trailing spaces.
4. Harden the auth callback's `next` handling against backslash and protocol-relative URL tricks; permit only same-origin relative paths.
5. Do not derive confirmation redirect origins from untrusted host headers. Use an explicit configured site URL and a documented local-development fallback.
6. Add authenticated organization selection only after membership resolution is server-validated.
7. Add audit events for invitations, role changes, membership suspension, and organization lifecycle changes.

## Release gates

- [ ] Design review of organization lifecycle, invitations, roles, and first-owner provisioning.
- [ ] Migration reviewed against the live schema and migration history.
- [ ] Migration applied only to an isolated preview/staging Supabase project first.
- [ ] RLS tests prove cross-tenant SELECT/INSERT/UPDATE/DELETE isolation.
- [ ] Server-action and route-handler authorization tests pass.
- [ ] Static import check proves workspace code cannot access service-role helpers.
- [ ] Auth signup, confirmation, login, logout, session refresh, and callback redirect tests pass.
- [ ] Supabase security and performance advisors reviewed after staging migration.
- [ ] Separate explicit approval before production migration, grants, auth configuration, or customer data activation.

## Explicitly not performed

No SQL DDL, migration, grant, policy, extension move, function alteration, auth setting, secret change, customer data access, email send, CRM workflow, merge, or production deployment was performed for this phase.
