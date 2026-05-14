import { useState, useCallback } from "react";
import { streamChatResponse, Message } from "../lib/api";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (userInput: string) => {
    const userMsg: Message = { role: "user", content: userInput };
    const updatedMessages = [...messages, userMsg];

    setMessages(updatedMessages);
    setIsLoading(true);

    setMessages(prev => [...prev, { role: "assistant", content: "" }]);

    await streamChatResponse(
      updatedMessages,
      (chunk) => {
        setMessages(prev => {
          const copy = [...prev];
          copy[copy.length - 1].content += chunk;
          return copy;
        });
      },
      () => setIsLoading(false)
    );
  }, [messages]);

  const clearChat = () => setMessages([]);

  return { messages, isLoading, sendMessage, clearChat };
}