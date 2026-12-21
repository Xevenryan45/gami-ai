import type { Message } from "../components/chat/ChatMessage";

const API_URL = "http://localhost:8000";

interface ChatResponse {
  response: string;
}

export async function sendMessage(
  message: string,
  conversationHistory: Message[]
): Promise<string> {

  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      message,
      conversation_history: conversationHistory.map(
        ({ role, content }) => ({
          role,
          content,
        })
      ),
    }),
  });

  if (!response.ok) {
    throw new Error(`GAMI API error: ${response.status}`);
  }

  const data: ChatResponse = await response.json();

  return data.response;
}
