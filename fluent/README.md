<a id="readme-top"></a>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/othneildrew/Best-README-Template">
    <img src="public/logo.jpg" alt="Logo" width="100" height="100">
  </a>

  <h3 align="center">Fluent</h3>

  <p align="center">
    Language learning platform with gamification and immersive lessons
    <br />
    <a href="https://fluent-ashen.vercel.app/">View Demo</a>
    &middot;
    <a href="https://github.com/othneildrew/Best-README-Template/issues/new?labels=bug&template=bug-report---.md">Report Bug</a>
    &middot;
    <a href="https://github.com/othneildrew/Best-README-Template/issues/new?labels=enhancement&template=feature-request---.md">Request Feature</a>
  </p>
</div>

## About The Project

Fluent is a Duolingo-style language learning platform with guided lessons, interactive exercises, progress tracking, XP, quests, leaderboards, and optional subscriptions.

## Built With

- Next.js 16, React 19, TypeScript
- Drizzle ORM
- Neon Serverless PostgreSQL
- Clerk authentication
- Stripe subscriptions (optional)

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- A Neon project
- Clerk keys for authenticated online use
- Stripe keys only if subscription checkout is enabled

### Installation

From this `fluent` directory:

```sh
npm install
```

Create a local environment file:

**PowerShell**
```powershell
Copy-Item .env.example .env.local
```

Set the following values in `.env.local`:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection string for application queries. |
| `DATABASE_URL_UNPOOLED` | Neon direct connection string for Drizzle schema changes. |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key. |
| `CLERK_SECRET_KEY` | Clerk secret key. |
| `STRIPE_API_KEY` | Optional Stripe secret key. |
| `STRIPE_WEBHOOK_SECRET` | Optional Stripe webhook signing secret. |

Use the connection strings from the **readdy-dev** branch in the Neon project. The pooled hostname contains `-pooler`; the direct hostname does not. Never commit `.env.local`, publish credentials, or place server secrets in browser code.

### Database commands

```sh
npm run db:check
npm run db:push
```

- `db:check` verifies the pooled Neon connection without changing data.
- `db:push` synchronizes the Drizzle schema in `db/schema.ts` with the database and should use `DATABASE_URL_UNPOOLED`.
- `db:seed` is an optional sample-data script. It currently deletes existing course/progress/subscription rows before inserting Japanese demo content. **Do not run it against a database containing data you want to keep.**

The Neon development branch has the Fluent tables created from the current Drizzle schema. It is intentionally separate from the `production` branch; no production tables or records were changed.

### Run Fluent

```sh
npm run dev
```

Open http://localhost:3000.

### Deployment and offline mode

The Next.js application requires a server-capable host (for example, Vercel) to run Clerk, server actions, and database queries. GitHub Pages is static hosting and cannot run these server features.

Readdy 3's standalone `offline.html` remains local-first and does not require Neon, Clerk, or an internet connection. Keep its local progress behavior independent of the online database unless a separately designed, authenticated sync flow is added.

## Contributing

1. Create a feature branch.
2. Make and test your changes.
3. Open a pull request with a clear summary.
