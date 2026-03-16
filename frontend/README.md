# AI Expense Tracker

A full-stack expense tracker with an Expo mobile app, an Express API, SQLite persistence, and AI-powered natural-language parsing.

## Stack

- Mobile: Expo Router, React Native, TypeScript
- Backend: Node.js, Express, TypeScript
- Database: SQLite with `better-sqlite3`
- AI: Groq or any OpenAI-compatible chat completion API

## Project Structure

```text
gradeCaptial/
├── frontend/
│   └── expenseTracker/
│       ├── app/          Expo Router entrypoints
│       ├── src/          Mobile modules
│       └── README.md
└── backend/
    ├── src/
    │   ├── database/     SQLite connection + repository
    │   ├── routes/       Express route handlers
    │   ├── services/     AI parser + expense orchestration
    │   ├── types/        Shared backend domain types
    │   └── utils/        Env validation + logging
    └── data/             SQLite database file
```

## Setup

### 1. Mobile app

```bash
cd /Users/abhaysingla/Documents/gradeCaptial/frontend/expenseTracker
npm install
cp .env.example .env
npm run start
```

### 2. Backend API

```bash
cd /Users/abhaysingla/Documents/gradeCaptial
cp backend/.env.example backend/.env
cd backend
nvm install 24
nvm use 24
cd ../frontend/expenseTracker
npm run backend:install
npm run backend:dev
```

### 3. Configure environment values

Mobile `.env`

```bash
EXPO_PUBLIC_API_URL=http://localhost:3000
```

Backend `/Users/abhaysingla/Documents/gradeCaptial/backend/.env`

```bash
PORT=3000
DATABASE_PATH=./data/expenses.db
AI_API_URL=https://api.groq.com/openai/v1/chat/completions
AI_MODEL=llama-3.1-70b-versatile
AI_API_KEY=your_api_key_here
LOG_LEVEL=info
```

If you test on a physical phone, replace `localhost` in `EXPO_PUBLIC_API_URL` with your machine's LAN IP.

## API

- `GET /health`
- `GET /api/expenses`
- `POST /api/expenses`
- `DELETE /api/expenses/:id`

`POST /api/expenses` body:

```json
{
  "input": "Spent 850 on lunch with client at Taj"
}
```

## Current verification

- `npm run lint` in the Expo app: passes
- `npx tsc --noEmit` in the Expo app: passes
- Backend runtime note: use Node 24 because `better-sqlite3` does not currently build on Node 25

## Notes

- The mobile app uses a single `FlatList` screen with pull-to-refresh, optimistic deletion, and transient success feedback.
- The backend separates routing, orchestration, AI parsing, and persistence so it is easier to extend with auth, tests, or edit endpoints later.
