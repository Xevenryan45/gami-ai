import { useState } from "react";
import {
  BrainCircuit,
  MessageSquare,
  Plus,
  Settings,
  PanelLeftClose,
  MoreHorizontal,
  Pencil,
  Trash2,
  Share2,
  Pin,
  Archive,
  ArchiveRestore,
} from "lucide-react";

import type { Conversation } from "../../types/conversation";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onRenameConversation: (id: string) => void;
  onShareConversation: (id: string) => void;
  onTogglePin: (id: string) => void;
  onToggleArchive: (id: string) => void;
  onDeleteConversation: (id: string) => void;
}

function Sidebar({
  conversations,
  activeConversationId,
  onNewChat,
  onSelectConversation,
  onRenameConversation,
  onShareConversation,
  onTogglePin,
  onToggleArchive,
  onDeleteConversation,
}: SidebarProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showArchived, setShowArchived] = useState(false);

  const pinned = conversations
    .filter((conversation) => conversation.isPinned && !conversation.isArchived)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const recent = conversations
    .filter((conversation) => !conversation.isPinned && !conversation.isArchived)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const archived = conversations
    .filter((conversation) => conversation.isArchived)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  function renderConversation(conversation: Conversation) {
    const isActive = conversation.id === activeConversationId;
    const isMenuOpen = conversation.id === openMenuId;
    const isArchived = !!conversation.isArchived;

    return (
      <div
        key={conversation.id}
        className={`conversation-item ${isActive ? "active" : ""}`}
      >
        <button
          className="sidebar-link conversation-select"
          onClick={() => {
            setOpenMenuId(null);
            onSelectConversation(conversation.id);
          }}
          title={conversation.title}
        >
          <MessageSquare size={17} />
          <span>{conversation.title}</span>
        </button>

        <button
          className="conversation-menu-trigger"
          aria-label={`Options for ${conversation.title}`}
          aria-expanded={isMenuOpen}
          onClick={() =>
            setOpenMenuId(isMenuOpen ? null : conversation.id)
          }
        >
          <MoreHorizontal size={19} />
        </button>

        {isMenuOpen && (
          <>
            <button
              className="menu-dismiss"
              aria-label="Close conversation menu"
              onClick={() => setOpenMenuId(null)}
            />

            <div className="conversation-menu">
              <button
                onClick={() => {
                  setOpenMenuId(null);
                  onRenameConversation(conversation.id);
                }}
              >
                <Pencil size={15} />
                Rename
              </button>

              <button
                onClick={() => {
                  setOpenMenuId(null);
                  onShareConversation(conversation.id);
                }}
              >
                <Share2 size={15} />
                Share conversation
              </button>

              <button
                onClick={() => {
                  setOpenMenuId(null);
                  onTogglePin(conversation.id);
                }}
              >
                <Pin size={15} />
                {conversation.isPinned ? "Unpin" : "Pin"}
              </button>

              <button
                onClick={() => {
                  setOpenMenuId(null);
                  onToggleArchive(conversation.id);
                }}
              >
                {isArchived ? (
                  <ArchiveRestore size={15} />
                ) : (
                  <Archive size={15} />
                )}
                {isArchived ? "Restore from archive" : "Archive"}
              </button>

              <div className="conversation-menu-divider" />

              <button
                className="danger-menu-item"
                onClick={() => {
                  setOpenMenuId(null);
                  onDeleteConversation(conversation.id);
                }}
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <BrainCircuit size={27} />
          <span>GAMI</span>
        </div>

        <button className="icon-button" title="Close sidebar">
          <PanelLeftClose size={19} />
        </button>
      </div>

      <button className="new-chat-button" onClick={onNewChat}>
        <Plus size={18} />
        <span>New conversation</span>
      </button>

      <div className="sidebar-section">
        {pinned.length > 0 && (
          <>
            <p className="sidebar-label">PINNED</p>
            {pinned.map(renderConversation)}
          </>
        )}

        <p className="sidebar-label">RECENT</p>

        {recent.length > 0 ? (
          recent.map(renderConversation)
        ) : (
          <p className="sidebar-empty">
            No recent conversations
          </p>
        )}

        <button
          className="archive-section-trigger"
          onClick={() => setShowArchived(!showArchived)}
        >
          <Archive size={16} />
          <span>Archived</span>
          <span className="archive-count">{archived.length}</span>
        </button>

        {showArchived && (
          <div className="archived-list">
            {archived.length > 0 ? (
              archived.map(renderConversation)
            ) : (
              <p className="sidebar-empty">
                No archived conversations
              </p>
            )}
          </div>
        )}
      </div>

      <div className="sidebar-spacer" />

      <button className="sidebar-link">
        <Settings size={18} />
        <span>Settings</span>
      </button>

      <div className="profile">
        <div className="profile-avatar">S</div>
        <div>
          <p className="profile-name">My Workspace</p>
          <p className="profile-status">Personal assistant</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
