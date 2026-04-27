const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 3000;

const API_URL = "https://is215-openai.upou.io/v1/chat/completions";

app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  const { reflection } = req.body;

  if (!reflection) {
    return res.status(400).json({ error: "Reflection is required." });
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are an AI Reflection Journal Assistant. Analyze the user's journal entry in a supportive and practical way. Do not give medical diagnosis. Keep the response concise and safe. Do not use Markdown symbols like ** or bullet points. Format the answer exactly using these plain text labels: Summary:, Main Feeling:, Helpful Advice:, Small Action Step:.",
          },
          {
            role: "user",
            content: reflection,
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "OpenAI request failed.",
      });
    }

    res.json({
      result: data.choices[0].message.content,
    });
  } catch (error) {
    res.status(500).json({
      error: "Server error. The AI response could not be generated.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
