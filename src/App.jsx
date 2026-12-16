import React, { useState, useEffect, useRef, useMemo, useCallback, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { Background3D } from './components/Background3D';

import { networkingData } from './data/networkingData';
import { gitData } from './data/gitData';
import { cicdData } from './data/cicdData';
import { aiData } from './data/aiData';
import { agentDevData } from './data/agentDevData';
import { pythonData } from './data/pythonData';
import { databaseData } from './data/databaseData';
import { gcpData } from './data/gcpData';
import { Check, ExternalLink } from 'lucide-react';

const TerminalSimulator = lazy(() => import('./components/TerminalSimulator'));
const QuizSection = lazy(() => import('./components/QuizSection'));
const DeploymentGuideView = lazy(() => import('./components/DeploymentGuideView'));

const THEME_STORAGE_KEY = 'devtech-compass-theme';

const ALL_SECTIONS = {
  networking: networkingData,
  git: gitData,
  cicd: cicdData,
  ai: aiData,
  'agent-dev': agentDevData,
  python: pythonData,
  database: databaseData,
  gcp: gcpData,
};

const SECTION_LABELS = {
  networking: 'Networking & CLI',
  git: 'Git Cheat Sheet',
  cicd: 'CI/CD Pipelines',
  ai: 'AI & ML Basics',
  'agent-dev': 'Google Agent Dev (ADK)',
  python: 'Python Essentials',
  database: 'Databases',
  gcp: 'GCP Cloud Platform',
};

const SECTION_COUNTS = Object.fromEntries(
  Object.entries(ALL_SECTIONS).map(([id, data]) => [id, data.items?.length ?? 0])
);

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

export function App() {
  const [activeSection, setActiveSection] = useState('networking');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState(getInitialTheme);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [pendingScrollId, setPendingScrollId] = useState(null);

  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!pendingScrollId) return;
    const frameId = requestAnimationFrame(() => {
      const target = document.getElementById(`topic-${pendingScrollId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollId(null);
    });
    return () => cancelAnimationFrame(frameId);
  }, [pendingScrollId, activeSection]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  const handleSelectSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    setSearchQuery('');
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToSection = useCallback((sectionId, itemId) => {
    setActiveSection(sectionId);
    setSearchQuery('');
    setIsSidebarOpen(false);
    setPendingScrollId(itemId);
  }, []);

  const trimmedQuery = searchQuery.trim();
  const isSearchMode = trimmedQuery.length > 0;

  const displayedSectionData = useMemo(() => {
    if (!isSearchMode) {
      return ALL_SECTIONS[activeSection];
    }

    const q = trimmedQuery.toLowerCase();
    const matchedItems = [];
    const matchedSections = new Set();

    Object.entries(ALL_SECTIONS).forEach(([sectionId, section]) => {
      const sectionLabel = SECTION_LABELS[sectionId] || section.title;
      (section.items || []).forEach((item) => {
        const isMatch =
          item.name?.toLowerCase().includes(q) ||
          item.summary?.toLowerCase().includes(q) ||
          item.why?.toLowerCase().includes(q) ||
          item.outcome?.toLowerCase().includes(q) ||
          item.category?.toLowerCase().includes(q) ||
          item.syntax?.toLowerCase().includes(q) ||
          sectionLabel.toLowerCase().includes(q);

        if (isMatch) {
          matchedSections.add(sectionId);
          matchedItems.push({
            ...item,
            sectionId,
            sectionLabel,
          });
        }
      });
    });

    return {
      id: 'global-search',
      title: `Search Results for "${trimmedQuery}"`,
      subtitle:
        matchedItems.length > 0
          ? `Found ${matchedItems.length} matching module${matchedItems.length === 1 ? '' : 's'} across ${matchedSections.size} knowledge section${matchedSections.size === 1 ? '' : 's'}. Click any section badge to jump directly there.`
          : `No modules matched "${trimmedQuery}" across all ${Object.keys(ALL_SECTIONS).length} knowledge sections.`,
      items: matchedItems,
    };
  }, [isSearchMode, trimmedQuery, activeSection]);

  const modalFallback = (
    <div className="modal-backdrop" role="status" aria-live="polite">
      <div className="modal-loading-pill">Loading...</div>
    </div>
  );

  return (
    <>
      {/* 3D Animated Background */}
      {theme === 'dark' && <Background3D />}

      <div className="app-container">
        <Navbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          theme={theme}
          toggleTheme={toggleTheme}
          openTerminal={() => setIsTerminalOpen(true)}
          openQuiz={() => setIsQuizOpen(true)}
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />

        <div className="main-layout">
          <Sidebar
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            sectionCounts={SECTION_COUNTS}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <main className="content-area">
            {!isSearchMode && activeSection === 'deployment-guide' ? (
              <Suspense fallback={<div className="glass-card">Loading deployment guide...</div>}>
                <DeploymentGuideView showToast={showToast} />
              </Suspense>
            ) : (
              <TopicView
                sectionData={displayedSectionData}
                showToast={showToast}
                isSearchMode={isSearchMode}
                onClearSearch={() => setSearchQuery('')}
                onJumpToSection={handleJumpToSection}
              />
            )}
          </main>
        </div>

        <footer className="footer">
          <div>
            <strong>DevTech Compass</strong> — Master Computer Science, CLI Tools, DevOps &amp; Cloud Fundamentals.
          </div>
          <div className="footer-meta">
            <span>3D Interactive Developer Knowledge Platform • Hosted on GitHub &amp; Netlify</span>
            <span className="footer-dot" aria-hidden="true">•</span>
            <a
              href="https://manikandanmuthiah.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="author-link footer-author-link"
            >
              <span>Built by Manikandan Muthiah</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </footer>

        {isTerminalOpen && (
          <Suspense fallback={modalFallback}>
            <TerminalSimulator
              isOpen={isTerminalOpen}
              onClose={() => setIsTerminalOpen(false)}
            />
          </Suspense>
        )}

        {isQuizOpen && (
          <Suspense fallback={modalFallback}>
            <QuizSection
              isOpen={isQuizOpen}
              onClose={() => setIsQuizOpen(false)}
            />
          </Suspense>
        )}

        {toastMessage && (
          <div className="toast" role="status" aria-live="polite">
            <Check size={18} color="var(--accent-green)" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
