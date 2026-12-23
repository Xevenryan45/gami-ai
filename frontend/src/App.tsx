
import { useEffect, useState } from "react";
import { Sparkles, X, Check, Trash2 } from "lucide-react";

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
    togglePinConversation,
    toggleArchiveConversation,
    deleteConversation,
  } = useConversations();

  const [isLoading, setIsLoading] = useState(false);
  const [renameTarget, setRenameTarget] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [feedback, setFeedback] = useState("");

  const messages = activeConversation?.messages ?? [];
  const hasStarted = messages.length > 0;

  useEffect(() => {
    if (!feedback) return;

    const timer = window.setTimeout(() => setFeedback(""), 3000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setRenameTarget(null);
        setDeleteTarget(null);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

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
      const response = await sendMessage(content, previousMessages);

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

  function openRenameDialog(id: string) {
    if (isLoading) return;

    const conversation = conversations.find((item) => item.id === id);
    if (!conversation) return;

    setRenameTarget(id);
    setRenameValue(conversation.title);
  }

  function saveRename() {
    if (!renameTarget) return;

    const title = renameValue.trim();

    if (!title) return;

    renameConversation(renameTarget, title);
    setRenameTarget(null);
    setFeedback("Conversation renamed");
  }

  async function handleShareConversation(id: string) {
    const conversation = conversations.find((item) => item.id === id);
    if (!conversation) return;

    const transcript = [
      `GAMI conversation: ${conversation.title}`,
      "",
      ...conversation.messages.map((message) =>
        `${message.role === "user" ? "You" : "GAMI"}:\n${message.content}`
      ),
    ].join("\n\n");

    try {
      if (navigator.share) {
        await navigator.share({
          title: conversation.title,
          text: transcript,
        });
        setFeedback("Share sheet opened");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(transcript);
        setFeedback("Conversation copied to clipboard");
      } else {
        setFeedback("Sharing is not supported by this browser");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.error("Conversation sharing failed:", error);
      setFeedback("Could not share conversation");
    }
  }

  function handleDeleteConversation(id: string) {
    if (isLoading) return;
    setDeleteTarget(id);
  }

  function confirmDeleteConversation() {
    if (!deleteTarget) return;

    deleteConversation(deleteTarget);
    setDeleteTarget(null);
    setFeedback("Conversation deleted");
  }

  return (
    <div className="app-container">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onRenameConversation={openRenameDialog}
        onShareConversation={handleShareConversation}
        onTogglePin={togglePinConversation}
        onToggleArchive={toggleArchiveConversation}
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
                <ChatMessage key={message.id} message={message} />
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
          <ChatInput onSend={handleSend} disabled={isLoading} />

          <p className="footer-note">
            GAMI is under active development. Intelligence
            is currently powered by a development provider.
          </p>
        </footer>
      </main>

      {renameTarget && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setRenameTarget(null);
            }
          }}
        >
          <form
            className="rename-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rename-title"
            onSubmit={(event) => {
              event.preventDefault();
              saveRename();
            }}
          >
            <div className="rename-modal-header">
              <div>
                <h2 id="rename-title">Rename conversation</h2>
                <p>Choose a name that helps you find it later.</p>
              </div>

              <button
                type="button"
                className="modal-close"
                aria-label="Close"
                onClick={() => setRenameTarget(null)}
              >
                <X size={19} />
              </button>
            </div>

            <label htmlFor="conversation-title">
              Conversation name
            </label>

            <input
              id="conversation-title"
              className="rename-input"
              value={renameValue}
              onChange={(event) => setRenameValue(event.target.value)}
              maxLength={80}
              autoFocus
            />

            <div className="rename-modal-footer">
              <button
                type="button"
                className="modal-cancel"
                onClick={() => setRenameTarget(null)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="modal-save"
                disabled={!renameValue.trim()}
              >
                <Check size={16} />
                Save changes
              </button>
            </div>
          </form>
        </div>
      )}

      {deleteTarget && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setDeleteTarget(null);
            }
          }}
        >
          <div
            className="rename-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <div className="rename-modal-header">
              <div>
                <h2 id="delete-title">Delete conversation?</h2>
                <p>
                  This conversation and its messages will be permanently
                  deleted from this browser. This action cannot be undone.
                </p>
              </div>

              <button
                className="modal-close"
                aria-label="Close"
                onClick={() => setDeleteTarget(null)}
              >
                <X size={19} />
              </button>
            </div>

            <div className="rename-modal-footer">
              <button
                className="modal-cancel"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>

              <button
                className="modal-save delete-confirm-button"
                onClick={confirmDeleteConversation}
              >
                <Trash2 size={15} />
                Delete conversation
              </button>
            </div>
          </div>
        </div>
      )}

      {feedback && (
        <div className="app-toast" role="status">
          <Check size={16} />
          {feedback}
        </div>
      )}
    </div>
  );
}

export default App;
