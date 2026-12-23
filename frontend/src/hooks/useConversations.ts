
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
      const parsed = JSON.parse(saved) as ConversationState;

      return {
        conversations: parsed.conversations.map((conversation) => ({
          ...conversation,
          isPinned: conversation.isPinned ?? false,
          isArchived: conversation.isArchived ?? false,
        })),
        activeConversationId: parsed.activeConversationId ?? null,
      };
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

  return cleanMessage.length > 42
    ? `${cleanMessage.slice(0, 39).trimEnd()}...`
    : cleanMessage;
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
      isPinned: false,
      isArchived: false,
    };

    setState((previous) => ({
      conversations: [newConversation, ...previous.conversations],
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

  function addMessage(conversationId: string, message: Message) {
    setState((previous) => ({
      ...previous,
      conversations: previous.conversations.map((conversation) => {
        if (conversation.id !== conversationId) return conversation;

        const firstUserMessage = !conversation.messages.some(
          (item) => item.role === "user"
        );

        return {
          ...conversation,
          title:
            firstUserMessage && message.role === "user"
              ? generateTitle(message.content)
              : conversation.title,
          messages: [...conversation.messages, message],
          updatedAt: Date.now(),
        };
      }),
    }));
  }

  function renameConversation(id: string, newTitle: string) {
    const title = newTitle.trim();

    if (!title) return;

    setState((previous) => ({
      ...previous,
      conversations: previous.conversations.map((conversation) =>
        conversation.id === id
          ? { ...conversation, title, updatedAt: Date.now() }
          : conversation
      ),
    }));
  }

  function togglePinConversation(id: string) {
    setState((previous) => ({
      ...previous,
      conversations: previous.conversations.map((conversation) =>
        conversation.id === id
          ? {
              ...conversation,
              isPinned: !conversation.isPinned,
              updatedAt: Date.now(),
            }
          : conversation
      ),
    }));
  }

  function toggleArchiveConversation(id: string) {
    setState((previous) => {
      const target = previous.conversations.find(
        (conversation) => conversation.id === id
      );

      if (!target) return previous;

      const willArchive = !target.isArchived;

      const conversations = previous.conversations.map((conversation) =>
        conversation.id === id
          ? {
              ...conversation,
              isArchived: willArchive,
              updatedAt: Date.now(),
            }
          : conversation
      );

      const activeConversationId =
        willArchive && previous.activeConversationId === id
          ? conversations.find(
              (conversation) =>
                !conversation.isArchived && conversation.id !== id
            )?.id ?? null
          : previous.activeConversationId;

      return { conversations, activeConversationId };
    });
  }

  function deleteConversation(id: string) {
    setState((previous) => {
      const conversations = previous.conversations.filter(
        (conversation) => conversation.id !== id
      );

      const activeConversationId =
        previous.activeConversationId === id
          ? conversations.find(
              (conversation) => !conversation.isArchived
            )?.id ?? conversations[0]?.id ?? null
          : previous.activeConversationId;

      return { conversations, activeConversationId };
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
    togglePinConversation,
    toggleArchiveConversation,
    deleteConversation,
  };
}

export default useConversations;
