# Flashcard Agent - Project Explanation

This project is a web-based Flashcard Agent that generates Q&A flashcards from notes using the Gemini 2.5 Flash model. It includes a lightweight frontend and a Node.js backend to keep the API key private.

## Components

1. server.js
- Purpose: Node.js/Express backend.
- Role: Serves the static frontend and exposes the POST /api/generate endpoint.
- Key logic:
  - Reads notes and card count from the request body.
  - Calls Gemini 2.5 Flash via the Google Generative AI SDK.
  - Asks the model to return a JSON array of { question, answer }.
  - Sanitizes and parses the response into JSON, then returns it to the client.

2. public/index.html
- Purpose: Main UI shell.
- Role: Provides the layout for the notes input, card count control, and results area.
- Includes links to styles and client-side script.

3. public/styles.css
- Purpose: UI styling.
- Role: Defines the visual design (typography, layout, colors, card styling) so the app feels polished and readable.

4. public/app.js
- Purpose: Client-side behavior.
- Role:
  - Collects notes and count from the UI.
  - Sends a POST request to /api/generate.
  - Renders returned flashcards into the page.
  - Handles loading/error states.

5. package.json
- Purpose: Project metadata and dependencies.
- Role: Defines the runtime libraries and the start script.

6. .env.example
- Purpose: Configuration template.
- Role: Shows where to place the Gemini API key.
- Actual key goes into .env (not committed).

7. .gitignore
- Purpose: Version control hygiene.
- Role: Prevents committing node_modules and .env.

## How data flows
1. User pastes notes and clicks Generate.
2. Frontend sends notes and desired card count to /api/generate.
3. Backend calls Gemini 2.5 Flash and asks for JSON flashcards.
4. Backend parses and returns the cards.
5. Frontend renders the cards for study.

## Configuration
- Put your API key in .env as:
  GEMINI_API_KEY=your_key_here

## Run it
- npm install
- npm start
- Open http://localhost:300
