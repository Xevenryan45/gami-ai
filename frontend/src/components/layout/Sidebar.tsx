import {
    BrainCircuit,
    MessageSquare,
    Plus,
    Settings,
    PanelLeftClose,
    Pencil,
    Trash2,
} from "lucide-react";
  
import type { Conversation } from "../../types/conversation";
  
interface SidebarProps {
    conversations: Conversation[];
    activeConversationId: string | null;
    onNewChat: () => void;
    onSelectConversation: (id: string) => void;
    onRenameConversation: (id: string) => void;
    onDeleteConversation: (id: string) => void;
}
  
function Sidebar({
    conversations,
    activeConversationId,
    onNewChat,
    onSelectConversation,
    onRenameConversation,
    onDeleteConversation,
}: SidebarProps) {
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
          <p className="sidebar-label">YOUR CONVERSATIONS</p>
  
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`conversation-item ${
                conversation.id === activeConversationId
                  ? "active"
                  : ""
              }`}
            >
              <button
                className="sidebar-link conversation-select"
                onClick={() => onSelectConversation(conversation.id)}
                title={conversation.title}
              >
                <MessageSquare size={18} />
                <span>{conversation.title}</span>
              </button>
  
              <div className="conversation-actions">
                <button
                  className="conversation-action"
                  title="Rename conversation"
                  aria-label={`Rename ${conversation.title}`}
                  onClick={() => onRenameConversation(conversation.id)}
                >
                  <Pencil size={14} />
                </button>
  
                <button
                  className="conversation-action delete"
                  title="Delete conversation"
                  aria-label={`Delete ${conversation.title}`}
                  onClick={() => onDeleteConversation(conversation.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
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
  