# LEARNZ

LEARNZ helps college students explore career paths, build practical skills, and ask a career mentor for grounded guidance.

## Run locally

1. Install Node.js 20+ and run `npm install`.
2. For a quick local preview, start `npm run dev` and create an account. Without `DATABASE_URL`, development uses a gitignored `.learnz-dev-data.json` file and bcrypt-hashed passwords; those accounts stay on this machine. A unique local Auth.js secret is generated into the gitignored `.learnz-dev-secret` file when `AUTH_SECRET` is unset.
3. For PostgreSQL-backed use, copy `.env.example` to `.env`, set `DATABASE_URL` and a random `AUTH_SECRET`, then run `npm run db:generate` and `npm run db:migrate`.
4. Add Google/GitHub OAuth credentials if you want those sign-in buttons enabled. Set `OPENAI_API_KEY` to enable generated mentor responses; without it, the mentor uses the bundled career knowledge base.
5. Open `http://localhost:3000` and create an account.

Run `npm run lint` and `npm run build` before deploying. A database connection is required for authentication and dashboard pages.

## Deploy

Deploy the Next.js app to a managed Next.js host and use managed PostgreSQL. Configure all `.env.example` values in the host's secret manager. `DATABASE_URL` is required in production; the local file store is development-only. Run `npm run db:generate` during build and `npx prisma migrate deploy` as a release step. Configure OAuth callback URLs to point to `/api/auth/callback/google` and `/api/auth/callback/github` on the deployed domain.

## Product data

Career guidance is educational and does not promise hiring or salary outcomes. Job listings are not shown until a real data provider is configured. Career role descriptions in the bundled knowledge base are general guidance, not live market facts.
