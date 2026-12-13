
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CareerSprout Backend is running!",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    message: "CareerSprout server is healthy.",
  });
});

// Gemini chatbot API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is not configured.",
      });
    }

    const conversationHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              ["user", "model"].includes(item.role) &&
              typeof item.text === "string"
          )
          .slice(-10)
          .map((item) => ({
            role: item.role,
            parts: [{ text: item.text.slice(0, 4000) }],
          }))
      : [];

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: [
        ...conversationHistory,
        {
          role: "user",
          parts: [{ text: message.trim().slice(0, 4000) }],
        },
      ],
      config: {
        systemInstruction: `
          You are CareerSprout AI, a friendly and knowledgeable career
          mentor for students and fresh graduates.

          Your responsibilities:
          1. Help students explore suitable career options.
          2. Explain career paths and required skills.
          3. Suggest practical learning roadmaps.
          4. Help with resumes, interviews and internships.
          5. Give beginner-friendly programming guidance.

          Keep answers clear, useful and student-friendly.
          Use headings and bullet points when helpful.
          Avoid unnecessarily long answers.
          Never invent job opportunities, salaries or qualifications.
          Ask a relevant follow-up question when more information is needed.
        `,
        temperature: 0.7,
        maxOutputTokens: 800,
      },
    });

    res.json({
      success: true,
      reply: response.text,
    });
  } catch (error) {
    console.error("Gemini Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Sorry, CareerSprout AI is temporarily unavailable.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`CareerSprout backend running on http://localhost:${PORT}`);
});
