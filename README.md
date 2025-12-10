
# Real-Time-Chat

Minimal private chat demo built with Next.js (App Router), Elysia, and Upstash Redis.

This repo demonstrates a tiny real-time-oriented workflow: create ephemeral chat rooms, store per-room metadata in Redis, and open a client page for each room.

## Key concepts
- Frontend: Next.js (App Router) pages live under `src/app/` (notably `page.tsx` and `rooms/[roomId]/page.tsx`).
- API: A small Elysia-based API is mounted inside `src/app/api/[[...slugs]]/route.ts`. The file exports `GET` and `POST` via `app.fetch`.
- Redis: `src/app/lib/radis.ts` initializes the Upstash Redis client (`Redis.fromEnv()`). Room metadata keys are prefixed with `meta:` and use a 10-minute TTL.

## Tech stack
- Next.js 16 (App Router)
- React 19 + TypeScript
- Elysia for small route handlers
- @upstash/redis for server-side storage
- nanoid for room IDs
- TanStack React Query for client mutation

## Quick start
1. Install dependencies

```bash
npm install
```

2. Provide env vars (example `.env.local`):

```env
UPSTASH_REDIS_REST_URL=https://<your-upstash-id>.upstash.io
UPSTASH_REDIS_REST_TOKEN=<your-token>
# Next.js will pick up .env.local automatically in dev
```

3. Run in development

```bash
npm run dev
```

Open http://localhost:3000

## Main files
- `src/app/api/[[...slugs]]/route.ts` — Elysia API that creates rooms and writes metadata to Redis.
- `src/app/lib/radis.ts` — Redis client (Upstash) initialization.
- `src/app/lib/client.ts` — Treaty-typed client for calling the API from the frontend.
- `src/app/page.tsx` — Landing page that creates rooms using `client.rooms.create.post()`.
- `src/app/rooms/[roomId]/page.tsx` — Room UI (countdown, input, copy link).
- `src/hooks/useUsername.ts` — Local username generation and storage.

## Redis permissions / NOPERM (Important)

Managed Redis providers like Upstash allow creating tokens with restricted ACLs. If you see an error like:

```
NOPERM this user has no permissions to run the 'hset' command or its subcommand
```

it means the token in your environment does not permit the `HSET` command. There are two approaches:

- Preferred (field-level operations): update the Upstash token to allow hash commands (`hset` or `@hash`) via the Upstash console or create a token with the required permissions.
- Workaround (already present in parts of the code): store metadata as a JSON string with `SET` and `EXPIRE` and treat it as a blob (read/parse, modify, set). If you choose this, centralize read/write into a helper to avoid format drift.

Example JSON read:

```ts
const raw = await redis.get(`meta:${roomId}`);
const meta = raw ? JSON.parse(raw) : null;
```

## Developer workflows
- Dev server: `npm run dev`
- Build: `npm run build`
- Start (production): `npm run start`

If you change API routes or `src/app/lib/client.ts`, update Treaty types to keep the typed client working.

## Recommended small improvements
- Add `src/app/lib/metadata.ts` helpers to abstract storage format (hash vs JSON). This prevents bugs when parts of the code use `HSET` and others use `SET`.
- Add a tiny test or script to validate Redis token permissions during CI (optional).

## Contributing
PRs welcome. If you modify Redis key formats, update README and central helpers accordingly.

---

If you'd like, I can add the `metadata` helper file and convert all reads/writes to use it. Reply with which storage format you prefer (hash or JSON blob) and I'll implement it.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
