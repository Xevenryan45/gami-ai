import { useState } from "react";
import { Sparkles } from "lucide-react";

import Sidebar from "./components/layout/Sidebar";
import ChatMessage, {
  type Message,
} from "./components/chat/ChatMessage";
import ChatInput from "./components/chat/ChatInput";

import "./App.css";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [hasStarted, setHasStarted] = useState(false);

  function handleSend(content: string) {
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content,
    };

    setMessages((previous) => [...previous, userMessage]);
    setHasStarted(true);

    // Temporary local development response.
    // We will replace this with the Python backend.
    const assistantMessage: Message = {
      id: Date.now() + 1,
      role: "assistant",
      content:
        "I received your message! My conversational intelligence is currently being developed. Soon, I'll be connected to my own backend brain.",
    };

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);
    }, 500);
  }

  function handleNewChat() {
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
            Development mode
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
                First interface prototype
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
            </div>
          )}
        </section>

        <footer className="chat-footer">
          <ChatInput onSend={handleSend} />

          <p className="footer-note">
            GAMI is under active development. Responses are simulated.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
