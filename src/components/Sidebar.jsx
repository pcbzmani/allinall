import React, { useEffect } from 'react';
import { Network, GitBranch, Cpu, Bot, Code2, Database, Cloud, Rocket, Sparkles, X, ExternalLink } from 'lucide-react';

const MENU_ITEMS = [
  { id: 'networking', label: 'Networking & CLI', icon: Network },
  { id: 'git', label: 'Git Cheat Sheet', icon: GitBranch },
  { id: 'cicd', label: 'CI/CD Pipelines', icon: Cpu },
  { id: 'ai', label: 'AI & ML Basics', icon: Bot },
  { id: 'agent-dev', label: 'Google Agent Dev (ADK)', icon: Sparkles },
  { id: 'python', label: 'Python Essentials', icon: Code2 },
  { id: 'database', label: 'Databases (SQL/NoSQL)', icon: Database },
  { id: 'gcp', label: 'GCP Cloud Platform', icon: Cloud },
  { id: 'deployment-guide', label: 'GitHub & Netlify Guide', icon: Rocket, fallbackCount: 'Guide' },
];

export function Sidebar({ activeSection, onSelectSection, sectionCounts = {}, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleItemClick = (id) => {
    onSelectSection(id);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="sidebar-nav"
        aria-label="Knowledge areas navigation"
        className={`sidebar ${isOpen ? 'open' : ''}`}
      >
        <div className="sidebar-mobile-header">
          <span className="sidebar-mobile-title">Navigation</span>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav-section">
          <div className="sidebar-title">Core Knowledge Areas</div>
          <ul className="sidebar-menu">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              const count = sectionCounts[item.id] ?? item.fallbackCount;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                    onClick={() => handleItemClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} style={{ flexShrink: 0 }} aria-hidden="true" />
                    <span className="sidebar-item-label">{item.label}</span>
                    {count !== undefined && (
                      <span className="sidebar-item-count">{count}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <a
            href="https://manikandanmuthiah.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="author-link"
          >
            <span>Built by Manikandan Muthiah</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </aside>
    </>
  );
}
