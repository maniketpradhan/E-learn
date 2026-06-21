import express from "express";
import client from "../utils/gpt.js";

const router = express.Router();

router.post("/", async (req, res) => {
    console.log("Chat route hit");
    try {
    const { message } = req.body;

    const completion = await client.chat.completions.create({
      "model": "gpt-5.4-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful tutor. Answer student doubts clearly and simply.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
    });
  } catch (err) {
    console.log("FULL ERROR:", err);;
    res.status(500).json({ error: "Error generating response" });
  }
});

export default router;