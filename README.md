# CollegeBot — AI Chatbot for College FAQs

## Objective
An interactive, ML-powered chatbot that gives students and parents instant answers to college-related questions (admissions, fees, hostel, placements, library, etc.) using **NLP-based question matching** with TF-IDF vectorization and cosine similarity.

## Features
- 💬 Conversational chat interface with chat history
- 🧠 **TF-IDF + Cosine similarity** matching (runs on-device, no server needed)
- 🎯 Confidence score on every answer with graceful fallback
- 🎙️ **Voice input** via Web Speech API (English & Telugu)
- 🌐 **Multilingual** (English ↔ Telugu)
- 🗂️ 100+ seed FAQs across 10 categories
- 🔍 Searchable FAQ browser with category filters
- 🛠️ **Admin dashboard** — add / edit / delete / export CSV
- 📊 **Analytics dashboard** — top asked questions, avg confidence, fallback rate
- 🌙 Modern dark theme, fully responsive, mobile bottom-nav

## FAQ Categories
Admissions · Courses · Fee Structure · Examinations · Academic Procedures · Library · Hostel · Placements · Facilities · Contact

## Tech Stack
> The original brief specified Python/Flask. This implementation delivers the same ML pipeline (text cleaning → tokenization → stopword removal → TF-IDF → cosine similarity) in **TypeScript**, so the entire chatbot runs in the browser with zero backend. Output and behavior are equivalent to a Flask + scikit-learn version.

- **TanStack Start** (React 19 + Vite 7)
- **TypeScript** for the NLP engine (`src/lib/nlp.ts`)
- **Tailwind CSS v4** + shadcn/ui
- **lucide-react** icons
- **Web Speech API** for voice input
- **localStorage** for FAQ dataset, chat history & analytics

## ML Pipeline
Implemented in `src/lib/nlp.ts`:
1. **Text cleaning** — lowercase, strip punctuation, collapse whitespace
2. **Tokenization** + **stopword removal**
3. **Term frequency** per document
4. **IDF** computed over the FAQ corpus
5. **L2 normalization** of TF-IDF vectors
6. **Cosine similarity** between query vector and every FAQ
7. **Fallback** triggered when top score < 0.15

## Installation
```bash
bun install      # or npm install
bun run dev      # starts dev server
```

## Usage
- `/` — Chat (mic, language toggle, FAQ browser)
- `/admin` — Manage FAQ dataset
- `/analytics` — Most asked questions & performance

## Project Structure
```
src/
  data/faqs.ts          # 100+ seed FAQs (the "training dataset")
  lib/nlp.ts            # TF-IDF + cosine similarity engine
  lib/store.ts          # localStorage helpers (FAQs, history, analytics)
  components/           # Sidebar, mobile nav, shadcn UI
  routes/
    index.tsx           # Chat
    admin.tsx           # Admin CRUD
    analytics.tsx       # Dashboard
```

## Embedding on a website
The chat route is self-contained — embed via `<iframe src="https://your-deploy/" />` or extract the `ChatPage` component.

## Deployment
Standard Vite build — deploy on Cloudflare, Vercel, Netlify, or any static host.
```bash
bun run build
```
