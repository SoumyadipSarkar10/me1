import type { NextApiRequest, NextApiResponse } from "next";
import { getAIResponse } from "../../lib/llm";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Allow requests from the HTML file
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages are required" });
  }

  try {
    const text = await getAIResponse(messages);
    return res.status(200).json({ text });
  } catch (error: any) {
    console.error("AI Error:", error);
    return res.status(500).json({
      error: "AI request failed",
      details: error.message,
    });
  }
}