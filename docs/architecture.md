# Architecture overview

Shield System is a standalone Next.js App Router application. HewaHelp and ShieldAI are distinct route-level experiences sharing the same navigation, design system, API runtime, and PostgreSQL database.

## Request paths

- `POST /api/analyze`: Zod validates scan type and content; URL input receives syntax validation and optional URLhaus reputation lookup; Gemini returns structured analysis when configured; demo pattern checks are used when no Gemini key exists; Prisma persistence is attempted when `DATABASE_URL` exists.
- `POST /api/emergency`: Zod validates the report; Gemini may summarize and suggest severity; a reference is generated; Prisma persistence is attempted when `DATABASE_URL` exists. No responder is contacted or dispatched.

## Data model

- `Analysis`: scan kind, preview, indicative score and level, summary, warning indicators, safe actions, evidence notes, provider and timestamp.
- `EmergencyRequest`: reference, report details, user-selected and AI-suggested severity, optional location/contact, anonymous flag, status and timestamps.

## Trust boundaries

- Gemini API keys and URLhaus keys are server-only.
- Submitted text is treated as untrusted data, not instructions.
- User-supplied URLs are never fetched by the application. The optional reputation lookup sends the address to URLhaus, not to the destination host.
- Browser scan history is local to the browser. Database writes are optional and require Supabase/PostgreSQL configuration.
- In-memory rate limiting is a development/MVP guard only; use a shared limiter for multi-instance production deployments.

## Shield System operations overview

- `GET /dashboard` is a public service directory and deployment-readiness overview. It intentionally uses illustrative readiness labels and does not expose incident records or claim live response capacity.
- `GET /api/health` is a minimal liveness endpoint. It does not disclose environment variables, database connectivity details or credentials.
