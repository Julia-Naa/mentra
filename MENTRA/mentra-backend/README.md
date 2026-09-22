# Mentra Backend

REST + real-time API for **Mentra**, a mental health support platform
connecting university students with counsellors/therapists — appointment
booking, real-time messaging, mood tracking, and reviews.

Companion frontend: [`mentra`](https://github.com/Julia-Naa/mentra) (Expo /
React Native).

## Tech Stack

- **Express** — REST API
- **Prisma + SQLite** — ORM and database
- **Socket.IO** — real-time messaging and notifications
- **JWT** (`jsonwebtoken`) — authentication
- **bcryptjs** — password hashing
- **multer** — avatar photo uploads

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your own values:

```bash
cp .env.example .env
```

| Variable       | Description                                      |
| -------------- | ------------------------------------------------- |
| `DATABASE_URL` | SQLite file path, e.g. `file:./dev.db`             |
| `JWT_SECRET`   | Long random string used to sign auth tokens        |
| `PORT`         | Port the server listens on (default `5000`)        |

### 3. Set up the database

```bash
npm run prisma:migrate
npm run seed
```

Seeding creates 3 therapist accounts (with weekly availability already set
up so they're immediately bookable), a handful of student accounts, and
sample resources. All seeded accounts use the password `password123`.

### 4. Run the server

```bash
npm run dev      # nodemon, auto-restarts on change
# or
npm start
```

The API is available at `http://localhost:5000` (or whatever `PORT` is set
to). Inspect the database at any time with:

```bash
npm run prisma:studio
```

## API Overview

| Area           | Base path         | Notes                                              |
| -------------- | ------------------ | --------------------------------------------------- |
| Auth           | `/auth`            | Signup, login, security-question password reset     |
| Appointments    | `/appointments`     | Booking, accept/reject/cancel                       |
| Availability    | `/availability`     | Weekly rules + generated bookable slots             |
| Messages        | `/messages`         | Conversations, threads, real-time via Socket.IO      |
| Moods           | `/moods`            | One entry per day, streak tracking                   |
| Notifications   | `/notifications`    | Read/unread state                                    |
| Resources       | `/resources`        | Articles/videos/guides, bookmarking                  |
| Reviews         | via `/therapists`   | Post-session ratings                                 |
| Profile         | `/profile`          | Account details, password, avatar upload             |
| Therapists      | `/therapists`       | Public-ish directory, filtering/sorting               |
| Students        | `/students`         | Counsellor-only roster + per-student detail           |
| Support         | `/support`          | Contact form submissions (no auth required)           |

All routes except `/auth/*` and `/support` require a `Authorization: Bearer
<token>` header, obtained from `/auth/login` or `/auth/signup`.

## Notes

- **SQLite, not Postgres**: chosen for local development simplicity. Arrays
  (e.g. a therapist's specializations) are stored as JSON-encoded strings
  since SQLite has no native list column type, and parsed/serialized at the
  API boundary (`src/lib/serialize.js`).
- Appointment status values `completed` and `expired` are never stored —
  they're derived at read time from the stored status and start time
  (`src/lib/appointments.js`), so nothing can go stale.
- Uploaded avatar photos are stored on local disk under `uploads/` (git-
  ignored) and served statically at `/uploads/...`.
