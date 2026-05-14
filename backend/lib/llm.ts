import Groq from "groq-sdk";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function getAIResponse(
  messages: { role: string; content: string }[]
): Promise<string> {
  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 1024,
    messages: [
      {
        role: "system",
        content: "You are a helpful, friendly AI assistant. Give clear and concise answers.",
      },
      ...messages,
    ] as any,
  });

  return response.choices[0]?.message?.content || "Sorry, could not generate a response.";
}