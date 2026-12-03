# CareerCompass AI

**Discover your direction. Build your future.**

CareerCompass AI is a full-stack career discovery, assessment, career matching, and personalized learning roadmap platform built with React, TypeScript, Vite, Tailwind CSS, Zustand, Recharts, and Node.js + Express.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, React Router, Zustand, Recharts, React Hook Form, Zod, Lucide React
- **Backend:** Node.js, Express, TypeScript, bcryptjs, jsonwebtoken, Helmet, express-rate-limit
- **Persistence:** Local JSON file storage (`backend/data/*.json`) + Zustand `localStorage` persistence
- **AI Integration:** Gemini API via backend proxy (`@google/generative-ai`) with automatic Demo Mode fallback when `GEMINI_API_KEY` is not set

## How to Run Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
The API server starts on `http://localhost:3001`.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The web application starts on `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:3001`.

## Environment Variables (`backend/.env`)

| Variable | Required | Default / Example | Description |
|---|---|---|---|
| `PORT` | No | `3001` | Port for the Express backend |
| `JWT_SECRET` | Yes (prod) | `careercompass-dev-secret-do-not-use-in-production` | Secret used to sign JWT auth tokens |
| `FRONTEND_URL` | No | `http://localhost:5173` | Allowed CORS origin |
| `GEMINI_API_KEY` | No | *(unset)* | Optional Google Gemini API key for live AI Career Mentor responses; falls back to Demo Mode if omitted |

## Features

- **Public Pages:** Landing Page, How It Works, Explore Careers, About, Signup, Login
- **Onboarding & Assessment:** 6-step onboarding wizard + 60+ question multi-section assessment (Interests, Aptitude, Personality/RIASEC, Work Style, Values) with save & resume
- **Career Matching & Exploration:** 7-dimension weighted matching algorithm, RIASEC radar & bar charts, Career Explorer with search/filters, Career Details, Side-by-Side Comparison, and 5-question Career Trials
- **Learning Execution:** Personalized phase-by-phase roadmaps, Daily Tasks with XP & streak tracking, Skill Tracker, Project Portfolio, Progress & Analytics, Achievements, Interview Prep, Resume Builder (with print/PDF export), AI Career Mentor, and Settings
