# LEARNZ architecture

LEARNZ is a responsive web platform for college students exploring career paths. The Next.js App Router owns public pages, dashboard screens, and server route handlers. React components use Framer Motion for UI motion; the sign-in scene uses React Three Fiber/Three.js. Tailwind is configured for utility styling, with shared visual tokens and responsive layouts in `src/app/globals.css`.

## Data and services

- PostgreSQL is accessed only from server code through Prisma. The schema covers accounts/sessions, user profiles, messages/conversations, saved paths, and saved companies.
- Local development without `DATABASE_URL` uses a gitignored JSON data file for accounts, profiles, saves, and conversations so the site can be explored without a PostgreSQL install. Passwords are still bcrypt-hashed. This fallback is disabled in production, where PostgreSQL is required.
- Auth.js supports credentials (email/password hash) and optional Google/GitHub OAuth. Credentials are created by a validated registration endpoint; passwords are hashed with bcrypt.
- Mentor requests are server-side, bounded, schema-validated, and use a small maintained career knowledge base for retrieval. OpenAI is optional and only called on the server when `OPENAI_API_KEY` is configured. Without it, the endpoint returns grounded knowledge-base guidance and labels it as such.
- Rate limits use a small in-process bucket for account creation and mentor requests. A multi-instance deployment should replace it with a shared managed limiter such as Redis so limits apply across instances.
- Job research must not fabricate openings. Live results require a configured provider; until one is integrated, the UI offers a transparent research workflow and source links the student supplies.
- Client state is for interaction only. Persistent profile and saved items belong to the signed-in user's database records.

## Security and operations

Set secrets in environment variables; never expose provider keys in client bundles. Auth.js uses secure session cookies in production. Route handlers validate input, scope database reads/writes to the authenticated user, and bound chat history. Deploy as a stateless Next.js app with managed PostgreSQL; run Prisma migrations during release. No Kubernetes configuration is used.
