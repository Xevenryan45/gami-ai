import { useState } from "react";
import { Sparkles } from "lucide-react";

import Sidebar from "./components/layout/Sidebar";
import ChatMessage, {
  type Message,
} from "./components/chat/ChatMessage";
import ChatInput from "./components/chat/ChatInput";

import useConversations from "./hooks/useConversations";
import { sendMessage } from "./services/chat";

import "./App.css";

function App() {
  const {
    conversations,
    activeConversation,
    activeConversationId,
    createConversation,
    switchConversation,
    addMessage,
    renameConversation,
    deleteConversation,
  } = useConversations();

  const [isLoading, setIsLoading] = useState(false);

  const messages = activeConversation?.messages ?? [];
  const hasStarted = messages.length > 0;

  async function handleSend(content: string) {
    if (isLoading) return;

    const conversationId =
      activeConversationId ?? createConversation();

    const previousMessages = activeConversation?.messages ?? [];

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content,
    };

    addMessage(conversationId, userMessage);
    setIsLoading(true);

    try {
      const response = await sendMessage(
        content,
        previousMessages
      );

      addMessage(conversationId, {
        id: Date.now() + 1,
        role: "assistant",
        content: response,
      });
    } catch (error) {
      console.error("GAMI communication error:", error);

      addMessage(conversationId, {
        id: Date.now() + 1,
        role: "assistant",
        content:
          "I'm having trouble connecting to my backend. Please check that my Python server is running.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function handleNewChat() {
    if (isLoading) return;
    createConversation();
  }

  function handleSelectConversation(id: string) {
    if (isLoading) return;
    switchConversation(id);
  }

  function handleRenameConversation(id: string) {
    if (isLoading) return;

    const conversation = conversations.find(
      (item) => item.id === id
    );

    if (!conversation) return;

    const newTitle = window.prompt(
      "Enter a new conversation title:",
      conversation.title
    );

    if (newTitle === null) return;

    if (!newTitle.trim()) {
      window.alert("Conversation title cannot be empty.");
      return;
    }

    renameConversation(id, newTitle);
  }

  function handleDeleteConversation(id: string) {
    if (isLoading) return;

    const conversation = conversations.find(
      (item) => item.id === id
    );

    if (!conversation) return;

    const confirmed = window.confirm(
      `Delete "${conversation.title}"? This cannot be undone.`
    );

    if (confirmed) {
      deleteConversation(id);
    }
  }

  return (
    <div className="app-container">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onRenameConversation={handleRenameConversation}
        onDeleteConversation={handleDeleteConversation}
      />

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
