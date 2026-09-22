# Mentra

A mental health support platform for university students — connect with
counsellors and therapists, book appointments, message securely, track your
mood, and find support resources.

Built with **Expo / React Native**, backed by the
[`mentra-backend`](https://github.com/Kobby-20/mentra-backend) API.

## Features

- **Student & counsellor accounts**, with role-specific dashboards
- **Appointment booking** against a counsellor's real weekly availability
- **Real-time messaging** between students and counsellors
- **Mood tracking** with streaks and a weekly history view
- **Post-session reviews** — real ratings, not placeholders
- **Resource library** — articles, videos, and guides, with bookmarking
- **Notifications** for booking requests, responses, and new messages
- **Profile management**, including real photo upload

## Tech Stack

- **Expo / React Native** (web, iOS, Android from one codebase)
- **React Context** for auth state
- **Socket.IO client** for real-time messaging/notifications
- **expo-secure-store** for token storage (with a web fallback)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the backend first

This app has no mock data — every screen talks to the real
[`mentra-backend`](https://github.com/Kobby-20/mentra-backend) API. Clone
and run that first (see its own README), then come back here.

### 3. Point the app at your backend

`api/config.js` resolves the API's base URL automatically for most cases —
`localhost:5000` on web, and your machine's LAN IP on a physical device via
Expo Go. If your backend runs somewhere else, edit that file.

### 4. Run the app

```bash
npx expo start --web   # fastest for development — runs in a browser
# or
npx expo start         # then scan the QR code with Expo Go on a device
```

## Demo Accounts

After seeding the backend (`npm run seed` in `mentra-backend`), these
accounts are ready to use (password for all: `password123`):

| Role       | Name           | Email                       |
| ---------- | -------------- | ---------------------------- |
| Student    | Ama Owusu      | `ama.owusu@mentra.test`      |
| Student    | Kwame Mensah   | `kwame.mensah@mentra.test`   |
| Counsellor | Dr. Ama Boateng | `ama.boateng@mentra.test`   |
| Counsellor | Dr. Kwame Asante | `kwame.asante@mentra.test` |
| Admin      | Mentra Admin     | `admin@mentra.test`         |

## Sharing a Live Link (Temporary Demo)

There's no permanent hosting set up for this project — running it means
running both servers locally (see this README and the backend's). For a
quick shareable link (e.g. to demo on another device, or send to someone
who can't run it locally), use [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/get-started/):

1. Download `cloudflared` for your OS from the
   [releases page](https://github.com/cloudflare/cloudflared/releases) — no
   account or signup required for a quick tunnel.
2. With the backend running (`npm run dev` in `mentra-backend`, default
   port 5000), tunnel it:
   ```bash
   cloudflared tunnel --url http://localhost:5000
   ```
   Copy the `https://*.trycloudflare.com` URL it prints — this is your
   backend's public URL.
3. With the frontend running (`npx expo start --web --port 8090`), point it
   at that backend URL and tunnel the frontend too:
   ```bash
   EXPO_PUBLIC_API_URL="<backend tunnel URL from step 2>" npx expo start --web --port 8090
   cloudflared tunnel --url http://localhost:8090   # in a second terminal
   ```
4. Share the second `https://*.trycloudflare.com` URL — that's the live app.

**This link is temporary** — it only works while both `cloudflared`
processes and both dev servers keep running on that machine. It's meant
for a same-day demo, not a permanent deployment. (A specific tunnel URL is
deliberately not committed here, since it would go stale the moment the
tunnel closes.)

## Project Structure

```
App.js                  # Root screen router
api/                     # Backend client, sockets, config
context/                 # Auth context
components/               # Shared UI (modals, sidebar, cards)
data/                     # Static content (FAQ, legal text)
hooks/                    # Shared hooks (unread counts, etc.)
screens/
  auth/                   # Login, signup, landing page
  student/                # Student-facing screens
  counsellor/              # Counsellor-facing screens
utils/                    # Shared helpers (formatting, avatar upload)
```

## Notes

- This app was built to replace an earlier prototype that ran entirely on
  hardcoded mock state — every screen now reads and writes real data through
  the backend API.
- A handful of features are intentionally not built: real social login
  (Google/Facebook/Apple) and video/voice calling. See the backend README
  for related notes.
- Admin accounts (practitioner verification, resource management) are
  created via self-service signup, same as student/counsellor accounts —
  a deliberate scope simplification for this project, not a
  production-safe pattern.
