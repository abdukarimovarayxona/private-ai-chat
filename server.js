require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve frontend files from the "public" folder
app.use(express.static("../frontend"));

// Chat endpoint
app.post("/chat", async (req, res) => {
  const { message } = req.body;

  // Basic validation
  if (!message || message.trim() === "") {
    return res.status(400).json({ error: "Message cannot be empty." });
  }

  // Check for API key
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API key is missing. Please set GROQ_API_KEY in your .env file." });
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: "You are a helpful, friendly AI assistant. Answer clearly and concisely.",
          },
          {
            role: "user",
            content: message,
          },
        ],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Groq API error:", errorData);
      return res.status(response.status).json({ error: "AI API error: " + (errorData.error?.message || "Unknown error") });
    }

    const data = await response.json();
    const aiReply = data.choices[0].message.content;

    return res.json({ reply: aiReply });

  } catch (error) {
    console.error("Server error:", error);
    return res.status(500).json({ error: "Internal server error. Please try again." });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
