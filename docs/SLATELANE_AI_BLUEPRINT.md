# SlateLane AI — Product Blueprint

## Product direction
SlateLane AI is a proposed trucking-focused B2B intelligence and sales workflow SaaS. Initial target users are US carriers and owner-operators, freight brokers, dispatch companies, and shippers.

## Existing foundation
Build additively in the existing `hananshakeel47/slatelane-dispatch` Next.js 16 / React 19 / TypeScript repository. Existing Supabase and Resend integrations, carrier CRM, onboarding flows, admin CRM, and outbound-email safety/audit components must be preserved.

## Product modules
1. Business Analyzer — website and business profile extraction; ICP and service-fit summary.
2. Company Discovery — search and filter companies using licensed, public, or otherwise permitted data sources.
3. Contact Research — role/contact enrichment with provenance, freshness, and verification states.
4. AI Outreach — personalized drafts grounded in business facts and user-approved messaging.
5. Campaign Workspace — draft review, approved sending, reply classification, opt-out and suppression handling.
6. Analytics — activity, replies, qualified prospects, and next-action reporting.
7. SaaS Administration — organizations, memberships, roles, credits, billing, audit logs, and usage limits.

## Proposed architecture
- Existing Next.js App Router application and TypeScript.
- Existing Supabase PostgreSQL/Auth. Add organization-scoped tables and RLS policies only after schema and existing auth flows are audited.
- Existing Resend integration, with strict per-user authorization, approved recipients, unsubscribe/suppression checks, rate limits, and immutable send audit.
- AI provider abstraction so the application can switch between providers and enforce quotas.
- Data-source adapters so no unlicensed database scraping or prohibited platform automation is required.
- Background job/queue layer for enrichment and campaigns once workload requirements are known.

## Delivery phases
1. Public marketing page and product identity.
2. Multi-tenant authentication and customer workspace.
3. Website-to-business analyzer.
4. Company discovery and saved prospect lists.
5. Contact research and verification.
6. AI outreach drafting and human approval.
7. Campaign execution, replies, follow-ups, suppression and analytics.
8. Agent orchestration and meeting workflows.
9. Credits, billing, and plans.
10. Security, compliance, observability, launch, and scale.

## Phase 1 acceptance criteria
- New public product route at `/ai`; existing `/` homepage and dispatch service flows remain unchanged.
- Responsive navigation, hero, product preview, capabilities, workflow, target segments, early-access CTA, FAQ, and footer.
- SEO metadata and social metadata.
- All product metrics in the visual mockup are explicitly illustrative; no false customer or performance claims.
- No database migration, secret change, email send, production deployment, or change to existing CRM workflows.

## Safety and operating constraints
- Preserve current production application and all existing routes.
- Work on a feature branch and use a preview deployment for review.
- Never send outreach automatically without explicit user authorization and compliant suppression/opt-out handling.
- Use only permitted data sources and respect privacy, CAN-SPAM, TCPA where applicable, and platform terms.
- Keep API keys server-side; never expose service-role credentials to browsers.
- Free tiers are for development/prototyping subject to vendor terms. Vercel Hobby is not suitable for commercial production use.
