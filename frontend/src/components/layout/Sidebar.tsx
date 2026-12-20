import {
    BrainCircuit,
    MessageSquare,
    Plus,
    Settings,
    PanelLeftClose,
  } from "lucide-react";
  
  interface SidebarProps {
    onNewChat: () => void;
  }
  
  function Sidebar({ onNewChat }: SidebarProps) {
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
          <p className="sidebar-label">WORKSPACE</p>
  
          <button className="sidebar-link active">
            <MessageSquare size={18} />
            <span>Conversations</span>
          </button>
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
  