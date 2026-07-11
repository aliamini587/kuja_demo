# Kuja Demo

Kuja Demo is a Persian RTL quest-discovery and interactive travel game experience inspired by Questo. It is built as a single-page Next.js app with city-based quest browsing, booking and reviews APIs, a local cart and checkout flow, a personal quest library, and two fully playable story quests.

## Highlights

- Persian-first RTL interface
- City and category filtering for quests across Tehran, Isfahan, Kiasar, and Noshahr
- Quest detail, booking, reviews, cart, checkout, and play overlays
- Playable quest flow with progress persistence and leaderboard scoring
- Prisma + SQLite backend for bookings, reviews, and leaderboard entries

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Zustand
- Prisma with SQLite
- Bun for local scripts

## Project Structure

- `src/app`: app entry, layout, and API routes
- `src/components/questo`: product UI and interactive quest flows
- `src/components/ui`: shared UI primitives
- `src/lib`: data, types, database client, and playable quest logic
- `prisma`: Prisma schema
- `public/images`: city and quest artwork
- `db/custom.db`: local SQLite database

## Getting Started

1. Install dependencies:

```bash
bun install
```

2. Create an environment file:

```bash
DATABASE_URL="file:./db/custom.db"
```

3. Generate the Prisma client:

```bash
bun run db:generate
```

4. Start the development server:

```bash
bun run dev
```

Open `http://localhost:3000`.

## Available Scripts

- `bun run dev`: start the Next.js dev server on port 3000
- `bun run build`: create a production build
- `bun run start`: run the production server
- `bun run lint`: run ESLint
- `bun run db:push`: sync Prisma schema to SQLite
- `bun run db:generate`: generate Prisma client
- `bun run db:migrate`: create and apply a development migration
- `bun run db:reset`: reset the local database

## API Endpoints

- `GET /api/quests`: quest data
- `GET /api/reviews`: merged static and database reviews
- `POST /api/reviews`: submit a review
- `GET /api/bookings`: recent bookings
- `POST /api/bookings`: create a booking
- `GET /api/leaderboard`: merged leaderboard data
- `POST /api/leaderboard/add`: add play-earned score

## Notes

- Static quest content is stored in `src/lib/data.ts`.
- User-generated and gameplay-related data is stored in SQLite through Prisma.
- Some UI text and content is in Persian and intended for RTL rendering.
