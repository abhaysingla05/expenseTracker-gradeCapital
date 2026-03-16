# AI Expense Tracker Backend

Node.js + Express + SQLite + Groq/OpenAI-compatible parsing.

## Setup

```bash
cd backend
nvm use || nvm install 24
npm install
cp .env.example .env
# edit AI_API_KEY and optional AI_API_URL/AI_MODEL
npm run dev
```

## Node Version

Use Node 24 for the backend. `better-sqlite3` does not currently build on Node 25.

## Endpoints
- `GET /health`
- `POST /api/expenses` `{ input: string }`
- `GET /api/expenses`
- `DELETE /api/expenses/:id`
