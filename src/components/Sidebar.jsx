
import React from "react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">F</div>
        <h2>FlowBoard</h2>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Dashboard
          </a>
          <a href="#my-tasks" className="nav-link">
            <span>☷</span> My Tasks
          </a>
          <a href="#board" className="nav-link">
            <span>▤</span> Kanban Board
          </a>
          <a href="#completed" className="nav-link">
            <span>✓</span> Completed
          </a>
        </nav>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">PREFERENCES</p>

        <nav className="sidebar-nav">
          <a href="#settings" className="nav-link">
            <span>⚙</span> Settings
          </a>
          <a href="#help" className="nav-link">
            <span>?</span> Help & Support
          </a>
        </nav>
      </div>

      <div className="sidebar-profile">
        <div className="profile-avatar">Y</div>
        <div>
          <h4>My Workspace</h4>
          <p>Personal Account</p>
        </div>
        <span className="profile-menu">•••</span>
      </div>
    </aside>
  );
}

export default Sidebar;
