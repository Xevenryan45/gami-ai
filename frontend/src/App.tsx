import { useState } from "react";
import { Sparkles } from "lucide-react";

import Sidebar from "./components/layout/Sidebar";
import ChatMessage, {
  type Message,
} from "./components/chat/ChatMessage";
import ChatInput from "./components/chat/ChatInput";

import { sendMessage } from "./services/chat";

import "./App.css";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [hasStarted, setHasStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSend(content: string) {
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content,
    };

    const previousMessages = messages;

    setMessages((previous) => [...previous, userMessage]);
    setHasStarted(true);
    setIsLoading(true);

    try {
      const response = await sendMessage(
        content,
        previousMessages
      );

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: response,
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);

    } catch (error) {
      console.error("GAMI communication error:", error);

      const errorMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          "I'm having trouble connecting to my backend. Please check that my Python server is running.",
      };

      setMessages((previous) => [
        ...previous,
        errorMessage,
      ]);

    } finally {
      setIsLoading(false);
    }
  }

  function handleNewChat() {
    if (isLoading) return;

    setMessages([]);
    setHasStarted(false);
  }

  return (
    <div className="app-container">
      <Sidebar onNewChat={handleNewChat} />

      <main className="chat-main">
        <header className="topbar">
          <div className="mobile-brand">
            <Sparkles size={20} />
            <span>GAMI</span>
          </div>

          <div className="status">
            <span className="status-dot" />
            Backend connected
          </div>
        </header>

        <section className="chat-area">
          {!hasStarted ? (
            <div className="welcome-screen">
              <div className="welcome-icon">
                <Sparkles size={30} />
              </div>

              <h1>Hello. I'm GAMI.</h1>

              <p>
                Your personal intelligence partner.
                <br />
                Let's think, learn, create and build together.
              </p>

              <div className="welcome-note">
                <span>✦</span>
                Connected to GAMI's Python backend
              </div>
            </div>
          ) : (
            <div className="messages-container">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                />
              ))}

              {isLoading && (
                <div className="loading-message">
                  GAMI is processing your message...
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="chat-footer">
          <ChatInput
            onSend={handleSend}
            disabled={isLoading}
          />

          <p className="footer-note">
            GAMI is under active development. Intelligence
            is currently powered by a development provider.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
