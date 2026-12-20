import { BrainCircuit, User } from "lucide-react";

export interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

interface ChatMessageProps {
  message: Message;
}

function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div className={`message-row ${message.role}`}>
      <div className="message-avatar">
        {isAssistant ? (
          <BrainCircuit size={19} />
        ) : (
          <User size={19} />
        )}
      </div>

      <div className="message-content">
        <p className="message-author">
          {isAssistant ? "GAMI" : "You"}
        </p>

        <p className="message-text">{message.content}</p>
      </div>
    </div>
  );
}

export default ChatMessage;
