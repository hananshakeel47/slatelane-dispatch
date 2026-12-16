# Phase 2 — Customer Authentication Foundation

## Scope
This phase introduces a customer-facing authentication boundary and a protected workspace shell at `/workspace`. It is deliberately separate from the internal `/admin` CRM and existing carrier/customer portals.

## Implemented in this branch
- Request-scoped Supabase SSR client using `@supabase/ssr` and cookies.
- Root Next.js 16 `proxy.ts` refreshes Supabase sessions using `auth.getClaims()` and protects `/workspace/*`.
- Email/password sign-in and sign-up server actions.
- PKCE confirmation callback at `/auth/callback`.
- Safe same-origin post-auth redirect validation.
- Protected customer workspace shell with no access to internal CRM records.
- No new tables, RLS policies, migrations, service-role use, or outbound email campaigns.

## Existing infrastructure constraints
The connected Supabase project is the existing SlateLane CRM database. It contains operational carrier and lead records. Do not reuse those tables as a customer SaaS tenant database and do not expose them to customer accounts.

The existing `src/lib/supabase/server.ts` and `src/lib/supabase/admin.ts` use a service-role key. They remain unchanged and must only be used for privileged server-side operations. Customer requests use the new cookie-backed publishable/anon-key client.

## Environment configuration
Existing deployment should have:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (supported as a compatibility fallback) or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Recommended explicit configuration:
- `NEXT_PUBLIC_SITE_URL=https://www.slatelanedispatch.com`

Before production sign-up is enabled, configure Supabase Auth Site URL and Redirect URLs for the production domain and intended preview domains. Update the Supabase confirmation email template to use the PKCE token-hash callback if the current template does not already do so. Verify email confirmation and password reset flows manually using a test account.

## Required next step before tenant data
Design and review a dedicated tenant schema, separate from carrier operations:
- `saas_organizations`
- `saas_memberships`
- `saas_profiles`
- organization-owned prospect, research, campaign, and usage tables in later phases

Every tenant-owned table must have RLS enabled and policies based on membership records. Membership role assignment must be protected against self-escalation. Do not authorize based on user-editable `user_metadata`. Use `auth.uid()` plus membership rows and least-privilege roles.

Do not apply schema changes to the live CRM database until a migration is reviewed and a safe preview/staging database is available. The currently connected `slatelane-preview` project is inactive; check cost and restore requirements before using it.

## Production release gates
- Verify Vercel build and route response.
- Configure Supabase Auth URL allowlists and email templates.
- Test sign-up confirmation, sign-in, invalid credentials, sign-out, expired sessions, and redirect handling.
- Confirm protected routes redirect anonymous users.
- Confirm no user can reach `/admin` or internal CRM data through the customer workspace.
- Complete tenant schema, RLS, and isolation tests before accepting real customer data.
