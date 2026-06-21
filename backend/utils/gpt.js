import dotenv from "dotenv";
dotenv.config();   // ✅ ADD THIS HERE

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default client;