import React from 'react';
import { Search, Terminal, HelpCircle, Sun, Moon, Rocket, Laptop, Menu, X } from 'lucide-react';

export function Navbar({
  searchQuery,
  setSearchQuery,
  theme,
  toggleTheme,
  openTerminal,
  openQuiz,
  activeSection,
  onSelectSection,
  isSidebarOpen,
  onToggleSidebar,
}) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="btn-icon mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isSidebarOpen}
          aria-controls="sidebar-nav"
        >
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <button
          type="button"
          className="nav-brand"
          onClick={() => onSelectSection('networking')}
          aria-label="DevTech Compass home"
        >
          <span className="nav-brand-icon" aria-hidden="true">
            <Laptop size={20} />
          </span>
          <span className="nav-brand-text">DevTech Compass</span>
        </button>
      </div>

      <div className="search-box">
        <Search className="search-icon" size={16} aria-hidden="true" />
        <input
          type="search"
          className="search-input"
          aria-label="Search across all developer knowledge sections"
          placeholder="Search all topics (nslookup, curl, git, python, gcp, ADK)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search query"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="nav-actions">
        <button
          type="button"
          className="btn btn-outline nav-action-btn"
          onClick={openTerminal}
          title="Interactive Terminal Simulator"
          aria-label="Open Interactive CLI Terminal Simulator"
        >
          <Terminal size={16} />
          <span className="nav-action-label">CLI Terminal</span>
        </button>

        <button
          type="button"
          className="btn btn-outline nav-action-btn"
          onClick={openQuiz}
          title="Knowledge Quiz"
          aria-label="Open Knowledge Quiz"
        >
          <HelpCircle size={16} />
          <span className="nav-action-label">Quiz</span>
        </button>

        <button
          type="button"
          className={`btn nav-action-btn ${activeSection === 'deployment-guide' && !searchQuery.trim() ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => onSelectSection('deployment-guide')}
          title="GitHub & Netlify Hosting Guide"
          aria-label="Open GitHub and Netlify Hosting Guide"
        >
          <Rocket size={16} />
          <span className="nav-action-label">GitHub &amp; Netlify</span>
        </button>

        <button
          type="button"
          className="btn-icon"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
