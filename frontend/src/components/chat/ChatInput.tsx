import { useState } from "react";
import { ArrowUp } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || disabled) return;

    onSend(trimmedMessage);
    setMessage("");
  }

  return (
    <form className="chat-input-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Message GAMI..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        disabled={disabled}
      />

      <button
        type="submit"
        className="send-button"
        disabled={!message.trim() || disabled}
        aria-label="Send message"
      >
        <ArrowUp size={20} />
      </button>
    </form>
  );
}

export default ChatInput;
