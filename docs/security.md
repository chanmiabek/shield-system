# Security and production-readiness baseline

## Implemented in this repository

- Supabase Auth email/password registration, email confirmation callback, sign-in, sign-out, and password recovery/reset.
- Database-triggered `USER` profile creation. Signup metadata cannot set a role.
- Server-side identity checks and distinct registered-user, responder, and administrator workspaces.
- Supabase PostgreSQL schema with row-level security for profile, organization, and case records.
- Owner-scoped case submission/tracking; responder access is organization-scoped and assignment-aware; administrator access is privileged.
- Staff TOTP MFA enrollment and assurance-level enforcement on staff pages.
- Administrator-only staff provisioning endpoint backed by the Supabase service-role key; the service key is server-only.
- Audit event table, case-change trigger, and role-provision audit entries.
- Shared Upstash Redis rate limiting when configured. Production requests fail closed if it is not configured.
- Existing request validation and bounded payloads remain in place.
- Dashboard HTML uses private, non-cacheable responses. Case dashboards subscribe to Supabase changes and still fetch records through existing role- and owner-scoped row-level security.

## Required deployment actions — do not accept sensitive live cases until complete

1. Apply `supabase/migrations/202611270001_security_foundation.sql` and `supabase/migrations/202611280001_case_realtime.sql` to the production Supabase project. Confirm RLS is enabled and test policies using separate USER, RESPONDER, and ADMIN accounts. Verify `emergency_requests` is included in the `supabase_realtime` publication.
2. Configure Supabase Auth email templates, SMTP, allowed redirect URLs, minimum password policy, leaked-password protection, session lifetime, and recovery settings. Enforce TOTP MFA for staff in Supabase Auth policy. Test factor recovery and staff offboarding.
3. Set all environment variables from `.env.example` in the deployment platform. `SUPABASE_SERVICE_ROLE_KEY` must never be prefixed with `NEXT_PUBLIC_`, returned to browsers, or logged.
4. Configure Upstash Redis and set both REST credentials. The in-process limiter is development-only; production fails closed without Redis.
5. Configure organization records and provision responder/admin roles through an already-authorized administrator account. Never update role from user-editable signup metadata.
6. Configure managed PostgreSQL point-in-time recovery and encrypted backups, define retention, and perform documented restore drills. Backups are an infrastructure responsibility and are not created by this application.
7. Configure centralized structured logs, error tracking, uptime/latency alerts, database alerts, security-event alerts, and on-call escalation. No monitoring vendor is provisioned by this repository.
8. Approve safeguarding procedures: informed consent, data minimization, least privilege, confidentiality, child/vulnerable-person safeguarding, mandatory reporting rules where applicable, staff vetting, escalation ownership, retention/deletion, breach response, and survivor-centered handling.
9. Complete a privacy impact assessment and local legal review for every country served. Review cross-border data processing and the AI provider's data handling.
10. Conduct independent penetration testing, dependency review, accessibility testing, load testing, disaster-recovery exercise, and formal operational sign-off.

## Important limitations

- This code is not independently certified, audited, or penetration-tested. No source-code change can truthfully certify the deployed service.
- The platform is not an emergency dispatch network and does not contact emergency services. Maintain clear instructions to use verified local emergency channels for immediate danger.
- AI-generated summaries and severity suggestions are advisory only; qualified staff make decisions.
- The initial staff provisioning API lists up to 1,000 Auth users. Large deployments should use a paginated, indexed provisioning workflow and an organization administration process.
- The current UI provides case visibility; a complete audited case assignment/status-transition workflow and secure notification integration require organization-specific operational rules.
- Supabase Auth MFA enforcement must also be configured in the Supabase project policy. Application route checks are defense in depth, not a replacement for provider-level policy.
- Live case updates require Supabase Realtime to be available and the case publication migration to be applied. Realtime events are not a replacement for server-side queries or RLS; dashboard data is re-fetched through the authenticated server client.
