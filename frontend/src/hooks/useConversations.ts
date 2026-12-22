import { useEffect, useState } from "react";

import type { Conversation } from "../types/conversation";
import type { Message } from "../components/chat/ChatMessage";

const STORAGE_KEY = "gami-conversations";

interface ConversationState {
  conversations: Conversation[];
  activeConversationId: string | null;
}

function loadConversations(): ConversationState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed: ConversationState = JSON.parse(saved);

      return parsed;
    }
  } catch (error) {
    console.error("Could not load conversations:", error);
  }

  return {
    conversations: [],
    activeConversationId: null,
  };
}

function useConversations() {
  const [state, setState] = useState<ConversationState>(
    loadConversations
  );

  // Save conversations whenever the state changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Create a new conversation.
  function createConversation(): string {
    const id = crypto.randomUUID();
    const now = Date.now();

    const newConversation: Conversation = {
      id,
      title: "New conversation",
      messages: [],
      createdAt: now,
      updatedAt: now,
    };

    setState((previous) => ({
      conversations: [
        newConversation,
        ...previous.conversations,
      ],
      activeConversationId: id,
    }));

    return id;
  }

  // Switch to an existing conversation.
  function switchConversation(id: string) {
    setState((previous) => ({
      ...previous,
      activeConversationId: id,
    }));
  }

  // Add a message to a conversation.
  function addMessage(
    conversationId: string,
    message: Message
  ) {
    setState((previous) => ({
      ...previous,

      conversations: previous.conversations.map(
        (conversation) => {
          if (conversation.id !== conversationId) {
            return conversation;
          }

          const isFirstMessage =
            conversation.messages.length === 0;

          const title =
            isFirstMessage && message.role === "user"
              ? message.content.slice(0, 40)
              : conversation.title;

          return {
            ...conversation,
            title,
            messages: [
              ...conversation.messages,
              message,
            ],
            updatedAt: Date.now(),
          };
        }
      ),
    }));
  }

  const activeConversation =
    state.conversations.find(
      (conversation) =>
        conversation.id === state.activeConversationId
    ) ?? null;

  return {
    conversations: state.conversations,
    activeConversation,
    activeConversationId: state.activeConversationId,
    createConversation,
    switchConversation,
    addMessage,
  };
}

export default useConversations;
