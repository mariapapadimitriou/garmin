# Garmin Dashboard

A sleek, Whoop-style health dashboard powered by the Garmin Health API.

## Features

- **Body Battery ring** — color-coded recovery (green/amber/red)
- **Sleep ring** — duration vs 8-hour goal, with full stage breakdown
- **Strain ring** — daily active calories vs 1,000 kcal target
- **Stats grid** — steps, resting HR, stress, SpO₂, active minutes, floors
- **24h heart rate chart** — area chart from `timeOffsetHeartRateSamples`
- **Sleep breakdown** — deep / REM / light / awake bar with score
- **Activity feed** — last 5 workouts with distance, HR, calories
- **Demo mode** — try the full UI without a Garmin account

## Tech stack

| Layer    | Technology                               |
| -------- | ---------------------------------------- |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Backend  | Node.js, Express, TypeScript             |
| Auth     | Garmin OAuth 1.0a via `oauth-1.0a`       |
| Charts   | Recharts                                 |

## Setup

### 1. Get Garmin API credentials

Apply for access at the [Garmin Health API developer portal](https://developer.garmin.com/health-api/overview/).  
You'll receive a **Consumer Key** and **Consumer Secret**.

### 2. Configure the backend

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and fill in your credentials
```

### 3. Install dependencies

```bash
npm install        # installs root + both workspaces
```

### 4. Run in development

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:3001

### 5. Set the OAuth callback URL

In the Garmin developer portal, set your callback URL to:

```
http://localhost:3001/api/auth/callback
```

For production replace `localhost:3001` with your server domain.

## Environment variables

| Variable                | Description                                 |
| ----------------------- | ------------------------------------------- |
| `GARMIN_CONSUMER_KEY`   | From Garmin developer portal                |
| `GARMIN_CONSUMER_SECRET`| From Garmin developer portal                |
| `SESSION_SECRET`        | Any long random string                      |
| `FRONTEND_URL`          | URL of the frontend (default: localhost:5173)|
| `PORT`                  | Backend port (default: 3001)                |

## Project structure

```
garmin/
├── backend/
│   └── src/
│       ├── server.ts          # Express app + session
│       ├── routes/
│       │   ├── auth.ts        # OAuth flow endpoints
│       │   └── garmin.ts      # Data API endpoints
│       └── services/
│           └── garminApi.ts   # OAuth signing + Garmin Health API calls
└── frontend/
    └── src/
        ├── App.tsx
        ├── api/client.ts      # Axios wrapper
        ├── components/        # Dashboard, RingChart, charts, cards
        ├── data/mockData.ts   # Demo mode data
        ├── hooks/             # useAuth, useGarminData
        └── types/garmin.ts    # Shared TypeScript types
```
