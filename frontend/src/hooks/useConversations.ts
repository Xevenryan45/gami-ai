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
      return JSON.parse(saved) as ConversationState;
    }
  } catch (error) {
    console.error("Could not load conversations:", error);
  }

  return {
    conversations: [],
    activeConversationId: null,
  };
}

function generateTitle(message: string): string {
  const cleanMessage = message.trim().replace(/\s+/g, " ");

  if (cleanMessage.length <= 42) {
    return cleanMessage;
  }

  return `${cleanMessage.slice(0, 39).trimEnd()}...`;
}

function useConversations() {
  const [state, setState] = useState<ConversationState>(
    loadConversations
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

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

  function switchConversation(id: string) {
    setState((previous) => ({
      ...previous,
      activeConversationId: id,
    }));
  }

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

          const isFirstUserMessage =
            !conversation.messages.some(
              (item) => item.role === "user"
            );

          const title =
            isFirstUserMessage && message.role === "user"
              ? generateTitle(message.content)
              : conversation.title;

          return {
            ...conversation,
            title,
            messages: [...conversation.messages, message],
            updatedAt: Date.now(),
          };
        }
      ),
    }));
  }

  function renameConversation(id: string, newTitle: string) {
    const title = newTitle.trim();

    if (!title) return;

    setState((previous) => ({
      ...previous,
      conversations: previous.conversations.map(
        (conversation) =>
          conversation.id === id
            ? {
                ...conversation,
                title,
                updatedAt: Date.now(),
              }
            : conversation
      ),
    }));
  }

  function deleteConversation(id: string) {
    setState((previous) => {
      const remaining = previous.conversations.filter(
        (conversation) => conversation.id !== id
      );

      const activeConversationId =
        previous.activeConversationId === id
          ? remaining[0]?.id ?? null
          : previous.activeConversationId;

      return {
        conversations: remaining,
        activeConversationId,
      };
    });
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
    renameConversation,
    deleteConversation,
  };
}

export default useConversations;
