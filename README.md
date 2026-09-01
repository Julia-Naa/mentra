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
  (Google/Facebook/Apple), video/voice calling, and an admin panel (the app
  has no admin-facing screens). See the backend README for related notes.
