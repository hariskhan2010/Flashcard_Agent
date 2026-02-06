const path = require("path");
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 300;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/generate", async (req, res) => {
  const { notes, count = 12 } = req.body || {};

  if (!notes || !notes.trim()) {
    return res.status(400).json({ error: "Notes are required." });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "Missing GEMINI_API_KEY in .env." });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = [
      "You are a flashcard generator.",
      "Create concise flashcards from the notes.",
      "Return a JSON array of objects with keys: question, answer.",
      "No markdown. No extra text.",
      `Create up to ${count} cards.`,
      "Notes:",
      notes
    ].join("\n");

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();

    if (text.startsWith("```")) {
      text = text.replace(/^```[a-zA-Z]*\n?/, "").replace(/```$/, "").trim();
    }

    const start = text.indexOf("[");
    const end = text.lastIndexOf("]");
    if (start !== -1 && end !== -1) {
      text = text.slice(start, end + 1);
    }

    const cards = JSON.parse(text);
    return res.json({ cards });
  } catch (err) {
    console.error("Generate error:", err);
    return res.status(500).json({
      error: "Failed to generate flashcards.",
      details: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Flashcard Agent running on http://localhost:${PORT}`);
});




