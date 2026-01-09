## Monorepo layout

- `apps/web`: Next.js 15 web app (App Router)
- `apps/mobile`: Expo React Native app
- `apps/api`: NestJS backend (REST + WebSockets + background jobs)
- `packages/types`: shared DTOs/types/schemas (Zod-first)
- `infra/*`: deployment/config scaffolding (Docker, Supabase, Meilisearch)

## Design goals

- TypeScript everywhere
- Shared DTOs and validation schemas
- Modular NestJS modules per domain (auth, users, listings, chat, moderation, ai, admin)
- Postgres + Redis + Meilisearch + S3-compatible storage

