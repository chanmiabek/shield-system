# Shield System — Community Protection & Digital Safety

A standalone, modular community protection platform with a unified operations overview and two service workspaces:

- **Operations dashboard** — unified service directory, operational readiness checklist and clear demo-mode status.
- **HewaHelp** — community emergency reports and humanitarian assistance requests, with optional Gemini-assisted triage.
- **ShieldAI** — message, job-offer and URL warning-signal analysis, with plain-language findings and recommended actions.

The design borrows broad editorial UX patterns from Hot in Juba (prominent navigation, featured content, category-led discovery, search-like task entry points, and content cards) without copying its brand, assets, text, or colors. Shield System uses an original dark navy, electric-blue and teal system.

## Stack

- Next.js App Router, React and TypeScript
- Tailwind CSS 4 with lightweight accessible UI primitives (shadcn-inspired)
- Prisma ORM and PostgreSQL (Supabase-compatible)
- Google Gemini via the official `@google/genai` SDK
- Zod validation, Lucide icons
- Optional URLhaus reputation lookup for URL scans

## Features

### HewaHelp
- Validated emergency/assistance request form
- Categories for medical, fire, protection, missing persons, food, water, shelter, transport and other
- User-selected urgency and optional location/contact
- Anonymous contact mode
- Generated reference number and clear submission acknowledgement
- Gemini summary/severity suggestion when configured; human review remains required
- PostgreSQL persistence when configured

### ShieldAI
- Message/email, fake job-offer and suspicious URL review
- Risk score and risk band (indicative, never a guarantee)
- Warning signs, plain-language explanation, safer next steps and verification checklist
- URL syntax validation; optional URLhaus lookup when configured
- Local demo analysis when Gemini key is absent
- Browser-local recent history; optional server-side PostgreSQL scan persistence

#### Platform operations

- `/dashboard` provides a central operations overview and readiness checklist. Its status indicators are illustrative, not live operational metrics.
- `GET /api/health` provides a minimal liveness response without exposing configuration secrets.\n## Safety boundaries
- The app does not open user-submitted URLs.
- It never claims a message is definitively fraudulent without verified evidence.
- A low score is not proof of safety; a warning sign is not proof of fraud.
- HewaHelp submission does not dispatch responders or contact emergency services.
- AI only assists triage; authorized people must verify and decide.
- API keys stay server-side. When Gemini is enabled, submitted text is sent to Google Gemini for analysis; disclose this to users and remove unnecessary personal data before scanning.

## Requirements

- Node.js 22+
- npm 10+
- Google AI Studio Gemini API key (optional for demo mode)
- Supabase PostgreSQL database (optional for local demo; required for durable shared records)

## Local setup

```bash
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:3000. Next.js and Prisma both read the `.env` file in this setup. On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

Without `GEMINI_API_KEY`, ShieldAI uses deterministic local pattern checks and HewaHelp uses a demo classification. The UI labels these as demo mode. Without a configured Supabase Auth project and applied SQL migration, authenticated submission and case tracking are unavailable. The application no longer silently treats a missing database as a successful durable submission. The Prisma generation helper supplies a local placeholder URL only for client generation, not for application persistence.

## Configure Gemini

1. Create an API key in [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Add it to `.env`:

```env
GEMINI_API_KEY="your-key"
GEMINI_MODEL="gemini-2.5-flash"
```

The key is read only by server routes. Do not use `NEXT_PUBLIC_GEMINI_API_KEY`.

## Configure Supabase + Prisma

1. Create a Supabase project and obtain the PostgreSQL connection strings.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the Supabase project API settings. The anon key is intended for browser use; never put the service-role key in a `NEXT_PUBLIC_` variable.
3. Set `SUPABASE_SERVICE_ROLE_KEY` for server-only administrator provisioning.
4. Set `DATABASE_URL` to the pooled connection string (port 6543, with `pgbouncer=true` if Supabase provides it).
5. Set `DIRECT_URL` to the direct connection string (port 5432) for schema operations.
6. Apply the schema:

```bash
npm run db:generate
npm run db:push
```

7. Confirm the Prisma `Analysis` table exists and apply the `supabase/migrations/` SQL for `profiles`, `organizations`, `emergency_requests`, `audit_events`, and realtime case updates.

## Optional URL reputation lookup

Configure `URLHAUS_AUTH_KEY` from [URLhaus](https://urlhaus.abuse.ch/api/) to enable server-side reputation checks. If the key is absent or the service is unavailable, the app reports that live reputation is not configured and continues with syntax/AI analysis only. An unlisted URL is not necessarily safe.

## Validation and build

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

No real external credentials are included. Build and run the demo locally before deploying.

## Deployment (Vercel)

1. Push this separate application to its own Git repository.
2. Import the repository into Vercel.
3. Set `GEMINI_API_KEY`, `GEMINI_MODEL`, `DATABASE_URL`, `DIRECT_URL`, `URLHAUS_AUTH_KEY` (optional), and `NEXT_PUBLIC_APP_URL` in Project Settings → Environment Variables.
4. Use the build command `npm run build`.
5. Run `npx prisma db push` once against the production Supabase database before opening the app to users.
6. Deploy and verify both `/hewahelp` and `/shieldai`.

For production traffic, replace the in-memory API rate limiter with a shared Redis/Upstash limiter, add authentication and staff RBAC for responder workflows, configure audit trails and retention policies, and use a verified human-operated incident management process. The MVP intentionally does not claim dispatch, verification, or live case assignment.

## Project structure

```text
app/
  api/analyze/       ShieldAI analysis endpoint
  api/emergency/     HewaHelp submission endpoint
  hewahelp/          HewaHelp request experience
  shieldai/          ShieldAI analysis workspace
  resources/         Digital-safety learning guides
components/          Shared navigation, forms and UI
lib/                 Shared auth, analysis, validation and infrastructure helpers
prisma/schema.prisma PostgreSQL models
```

## Open-source and attribution

The application uses open-source libraries listed in `package.json`. Hot in Juba is used only as a high-level layout/UX reference; this repository contains no copied site assets or articles.


## Real-world deployment requirements

This project is an extensible application foundation, not a certified emergency dispatch or security operations system. Before accepting real sensitive cases:

- Implement authentication with a maintained identity provider, enforce MFA for staff, and add server-side role and organization checks to every case read/write endpoint.
- Keep emergency records private. Never add an unauthenticated case-list endpoint or expose shared records to the public dashboard.
- Add assignment, escalation, status-transition rules, immutable audit events and notification delivery only after staff identities and authorization are in place.
- Use managed rate limiting, bot protection, monitoring, tested backups, encrypted transport/storage, secret rotation and a documented incident-response plan.
- Complete a privacy impact assessment, consent language, data-retention schedule, deletion workflow and local legal review for the regions served.
- Validate AI output with human review. Do not use AI scores alone to make decisions about protection, medical care, eligibility or law enforcement.
- Conduct accessibility, load, penetration and disaster-recovery testing with qualified reviewers before production use.

The operations dashboard deliberately labels itself as a demonstration environment. It does not fabricate live case counts, dispatch availability or verified incident intelligence.


## Identity, access and staff security

This version includes Supabase Auth flows at `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/reset-password`, and `/auth/mfa`. Apply the SQL migration in `supabase/migrations/` before running the authenticated app. New profiles receive `USER` in a database trigger; only an authenticated administrator can provision staff through the server-side admin endpoint. Responders and administrators must enroll TOTP MFA before opening staff workspaces.

Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` in addition to the existing variables. The service-role key must remain server-only. Production rate limiting fails closed until Upstash is configured. See `docs/security.md` for required launch gates, backups, monitoring, safeguarding, and independent testing.

The project is a hardened implementation baseline, not a certified emergency response service. Do not accept sensitive real-world cases until the deployment checklist, independent testing, legal review, safeguarding approvals, and operational staffing are complete.
#   s h i e l d - s y s t e m - a i  
 #   s h i e l d - s y s t e m  
 #   s h i e l d - s y s t e m  
 #   s h i e l d - s y s t e m  
 