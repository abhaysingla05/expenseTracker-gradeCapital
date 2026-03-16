# AI Expense Tracker

A full-stack, production-ready AI Expense Tracker that uses Natural Language Processing to categorize and manage personal finances. Featuring a premium **Modern Glassmorphism** UI and robust offline support.

Built by: Abhay Singla
Time to build: ~3 hours (with AI assistance)

## 🎥 Demo

https://drive.google.com/file/d/1arkjGlBDm_63sjEIMCSnpwb_vK3hFUp1/view?usp=sharing

## ✨ Features

- **Natural Language Parsing**: Just type "Spent 500 on dinner at Taj" and let AI handle the rest.
- **Modern Glassmorphism UI**: Stunning translucent visuals with deep gradients and blur effects.
- **Offline Support**: Instantly view your history even without an internet connection using local caching.
- **In-place Editing**: Effortlessly correct amounts or descriptions directly in the list.
- **Safety First**: Human-friendly error messages that guide you through parsing errors or network issues.
- **Coded for Quality**: Backend coverage with Jest and Supertest.

## 🛠️ Tech Stack

- **Mobile:** React Native, Expo (SDK 54), TypeScript, Expo Blur, Linear Gradient, AsyncStorage
- **Backend:** Node.js, Express, TypeScript, Zod
- **Database:** SQLite (better-sqlite3)
- **AI:** Groq (using `llama-3.3-70b-versatile`)

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your mobile device
- Groq API Key

### 1. Backend Setup
```bash
cd backend
npm install --ignore-scripts # ignore scripts for node version compatibility
cp .env.example .env
# Add your GROQ_API_KEY and other vars to .env
npm run dev
```

### 2. Mobile Setup
```bash
cd frontend
npm install
# Ensure you have a .env file with EXPO_PUBLIC_API_URL pointing to your backend
npx expo start
```
*Note: Scan the QR code with Expo Go (Android) or Camera (iOS).*

## 📁 Project Structure

- `backend/`: Express server, TypeScript services, and SQLite data repository.
- `frontend/`: React Native Expo application, featuring glassmorphic components and AsyncStorage caching.
- `backend/tests/`: Integration tests for API endpoints.

## 🤖 AI Prompt Design

I used a structured system prompt that enforces strict JSON output and categorization rules.

**The Prompt:**
> You are an expense parser. Extract expense information from natural language input.
> 1. Extract amount as number.
> 2. Default currency: INR.
> 3. Categorize into: Food & Dining, Transport, Shopping, Entertainment, Bills & Utilities, Health, Travel, Other.
> 4. Merchant: store name or null.

**Why this approach:**
By using a strictly defined JSON schema and `response_format: { type: "json_object" }` on Groq, we ensure the backend can reliably save data without brittle regex parsing. Human-friendly error handlers are baked into the system prompt to provide feedback when an amount is missing.

## ⏱️ Time Breakdown

| Task | Time |
|------|------|
| Project Setup | 3 min |
| Backend & DB | 11 min |
| AI Integration | 2 min |
| Mobile App UI | 5 min |
| UI Revamp (Glassmorphism) | 6 min |
| Bonus Features (Tests/Offline/Edit) | 7 min |
| **Total** | **34 min** |

## 🔮 What I'd Add With More Time

- [ ] Multi-currency support (Auto-conversion)
- [ ] Monthly spending analytics and charts
- [ ] Voice-to-text integration for hands-free adding

## 📜 License

MIT - Feel free to use this for your own projects!
