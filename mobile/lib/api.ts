const BACKEND_URL = "http://localhost:3000";

export type Message = { role: "user" | "assistant"; content: string };

export async function streamChatResponse(
  messages: Message[],
  onChunk: (text: string) => void,
  onDone: () => void
) {
  const response = await fetch(`${BACKEND_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const lines = decoder.decode(value).split("\n");
    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6);
        if (data === "[DONE]") { onDone(); return; }
        try {
          const parsed = JSON.parse(data);
          onChunk(parsed.text);
        } catch {}
      }
    }
  }
  onDone();
}