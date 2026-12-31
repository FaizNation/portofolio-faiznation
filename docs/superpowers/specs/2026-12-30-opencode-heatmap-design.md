# OpenCode Yearly Token Heatmap Spec

Replace the raw 14-column OpenCode usage preview table below GitHub Contributions on `/` with a GitHub-style yearly token heatmap persisted to PostgreSQL via Prisma and synced manually from the local OpenCode SQLite database.

## Context & Constraints
- OpenCode's local SQLite database (`~/.local/share/opencode/opencode.db`) stores every session and assistant message across all configured providers (`opencode`, `openrouter`, `google`, `github-copilot`) starting `2026-10-29` (~294.9M tokens), whereas the Console API only exports `provider: opencode` for the last 90 days.
- Deployed web runtimes (such as Vercel) cannot read the developer's local SQLite file directly, and `node:sqlite` must stay out of Next.js bundles.
- Sync is run manually on demand (`npm run sync:opencode`); the web API route strictly reads PostgreSQL via Prisma with zero PII.

## Design

### 1. Database (`prisma/schema.prisma`)
- Add `OpenCodeUsageDaily`:
  - `id` (`cuid`), `day` (`String`, UTC `YYYY-MM-DD`), `provider` (`String`), `model` (`String`), `requests` (`Int`), `inputTokens` (`BigInt`), `outputTokens` (`BigInt`), `reasoningTokens` (`BigInt`, default `0`), `cacheReadTokens` (`BigInt`), `cacheWriteTokens` (`BigInt`), `updatedAt` (`DateTime @updatedAt`).
  - `@@unique([day, provider, model])` and `@@index([day])`.
- Run `npx prisma db push` and `npx prisma generate`.

### 2. Manual Local Sync (`scripts/sync-opencode.mjs`)
- Added as `"sync:opencode": "node scripts/sync-opencode.mjs"` in `package.json`.
- Reads `session_message` (`type = 'assistant'` with `tokens`) from `OPENCODE_DB_PATH` or `~/.local/share/opencode/opencode.db` using Node's built-in `node:sqlite`, aggregated by UTC `(day, provider, model)`.
- Upserts all rows atomically into `OpenCodeUsageDaily` via Prisma (`@prisma/adapter-pg`), printing synced row count, active days, and total tokens.

### 3. Read API (`app/api/opencode-usage/route.ts`)
- `GET /api/opencode-usage` aggregates `OpenCodeUsageDaily` by `day` via Prisma `groupBy` and returns `{ years, days }` where each day contains `{ date, tokens, requests }` (`tokens` = `input + output + reasoning + cacheRead + cacheWrite`).

### 4. Yearly Heatmap UI (`components/OpenCodeUsage.tsx`, `app/globals.css`)
- Mirrors `ContributionHeatmap` in `components/SkillsTabs.tsx` right below GitHub Contributions:
  - Header: `{formatTokens(yearTokens)} OpenCode tokens in {year}` on the left, year `<select>` on the right (defaults to latest year with data).
  - Full-year calendar grid (`YYYY-01-01`..`YYYY-12-31`) padded to Sunday start (`grid-flow-col grid-rows-7`, `min-w-[560px]`), 0–4 intensity levels scaled relative to active days in that year using a blue/sky palette and `.heatmap-glow-blue` on level-4 days.
  - Hover tooltip: `{formatTokens(day.tokens)} tokens · {day.requests} requests · {date}`.

## Verification
- Run `npx prisma db push && npx prisma generate`.
- Run `npm run sync:opencode` and verify synced totals match `opencode.db` (~294.9M tokens across 22 active days) and are idempotent on re-run.
- Verify `GET /api/opencode-usage` returns yearly aggregates with zero PII.
- Run `npx tsc --noEmit`, `npx eslint`, and verify the rendered heatmap on `/` via headless browser.
