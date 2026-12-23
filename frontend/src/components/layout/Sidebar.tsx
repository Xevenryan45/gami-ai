import {
    BrainCircuit,
    MessageSquare,
    Plus,
    Settings,
    PanelLeftClose,
  } from "lucide-react";
  
  import type { Conversation } from "../../types/conversation";
  
  interface SidebarProps {
    conversations: Conversation[];
    activeConversationId: string | null;
    onNewChat: () => void;
    onSelectConversation: (id: string) => void;
  }
  
  function Sidebar({
    conversations,
    activeConversationId,
    onNewChat,
    onSelectConversation,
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
            <button
              key={conversation.id}
              className={`sidebar-link ${
                conversation.id === activeConversationId
                  ? "active"
                  : ""
              }`}
              onClick={() => onSelectConversation(conversation.id)}
              title={conversation.title}
            >
              <MessageSquare size={18} />
              <span>{conversation.title}</span>
            </button>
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
  