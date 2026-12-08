
import React from "react";

function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="header">
      <div className="header-title">
        <p className="header-greeting">Welcome back 👋</p>
        <h1>Dashboard</h1>
        <p className="header-date">{today}</p>
      </div>

      <div className="header-actions">
        <div className="header-search">
          <span>⌕</span>
          <input type="text" placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </div>

        <button className="notification-button" aria-label="Notifications">
          ♧
          <span className="notification-dot"></span>
        </button>

        <div className="header-avatar">Y</div>
      </div>
    </header>
  );
}

export default Header;
