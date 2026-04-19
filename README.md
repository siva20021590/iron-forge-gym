# Iron Forge Gym

A full-stack gym website for **Iron Forge Gym** — public marketing pages,
membership signup, class bookings, trial requests, contact form, and an
admin dashboard to manage everything.

Built with Next.js 14 (App Router) · TypeScript · Prisma · SQLite · NextAuth · Tailwind CSS.

## Getting started

```bash
# 1. Install dependencies (runs prisma generate automatically)
npm install

# 2. Copy env file and fill in NEXTAUTH_SECRET
cp .env.example .env
# edit .env — set NEXTAUTH_SECRET to a 32+ char random string

# 3. Push schema and seed demo data
npm run db:push
npm run db:seed

# 4. Run the dev server
npm run dev
```

Open <http://localhost:3000>.

## Admin dashboard

Seeded credentials:

- Email: `admin@ironforge.test`
- Password: `admin1234`

Log in at <http://localhost:3000/admin/login>.

Override the seeded credentials in production by setting `ADMIN_EMAIL` and
`ADMIN_PASSWORD` before running `npm run db:seed`.

## Scripts

| Command              | Purpose                                  |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the dev server                     |
| `npm run build`      | Production build                         |
| `npm run start`      | Run the production build                 |
| `npm run lint`       | Lint with Next.js ESLint rules           |
| `npm run typecheck`  | Strict TypeScript check                  |
| `npm run db:push`    | Push schema to the dev SQLite DB         |
| `npm run db:seed`    | Seed demo members, plans, classes, coaches |
| `npm run db:migrate` | Create & apply a dev migration           |

## Features

### Public site

- **Home** — hero, pillars, featured facilities, classes, trainers, pricing
- **Facilities** — 12 spaces with photos, descriptions and highlights
- **Classes** — every class catalogued with intensity, duration, capacity
- **Class detail** — full description, weekly schedule and a booking form
- **Schedule** — Monday–Sunday grid of every coached session
- **Trainers** — bios, specialties, certifications, classes coached
- **Membership** — 5 plans, monthly/quarterly/annual billing, add-ons, signup
- **Free trial** — one-day pass + coach onboarding
- **About** — story, values, stats, hours
- **Contact** — form + address, phone, email, WhatsApp, hours

### Admin dashboard

- **Overview** — membership, booking, trial and message counts + revenue
- **Memberships** — full list + inline status updates (pending · active · paused · cancelled)
- **Bookings** — full list + inline status updates (pending · confirmed · attended · cancelled)
- **Trials** — full list + inline status updates (new · contacted · scheduled · completed · closed)
- **Messages** — full contact messages + inline status updates (new · replied · closed)

## Branding

Everything visible on the site comes from `src/lib/brand.ts` — change the
club name, address, hours, contact, stats and colour emphasis from that file
without touching any page code. Colour palette lives in `tailwind.config.ts`.

## Database

The dev database is SQLite (`prisma/dev.db`). For production, switch the
Prisma `provider` to `postgresql` (or `mysql`) and point `DATABASE_URL` at
your production database.

Money is stored as integer paise to avoid floating-point rounding.
Pipe-separated text (`perks`, `specialties`, `certs`) is the simplest way to
store lightweight lists in SQLite — if you move to Postgres, convert these
to arrays.

## License

MIT © Iron Forge Gym
