# Flashcard Agent

A web-based Flashcard Agent that turns notes into concise Q&A flashcards using Gemini 2.5 Flash.

## Features
- Paste notes and generate study-ready flashcards in seconds.
- Adjustable card count.
- Simple, responsive web UI.
- API key stored in `.env` (not committed).

## Tech Stack
- Node.js + Express
- Google Generative AI SDK (Gemini 2.5 Flash)
- HTML, CSS, JavaScript

## Setup
1. Install dependencies:
   - `npm install`
2. Create a `.env` file (copy from `.env.example`) and add your key:
   - `GEMINI_API_KEY=your_key_here`
3. Start the server:
   - `npm start`
4. Open in your browser:
   - `http://localhost:300`

## Project Structure
- `server.js` - Backend API and static file server.
- `public/index.html` - UI layout.
- `public/styles.css` - Styling.
- `public/app.js` - Client-side logic.
- `.env.example` - Environment variable template.
- `EXPLANATION.md` - Component-by-component breakdown.

## Notes
- If the model returns extra text, the backend attempts to strip it and parse JSON safely.
- Keep your `.env` file private.
