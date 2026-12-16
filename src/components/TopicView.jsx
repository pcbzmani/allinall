import React, { useState, useRef, useEffect } from 'react';
import { Copy, Check, Terminal, CheckCircle2, ExternalLink, BookOpen, ArrowUpRight, SearchX, X } from 'lucide-react';
import { Card3D } from './Card3D';

export function TopicView({ sectionData, showToast, isSearchMode = false, onClearSearch, onJumpToSection }) {
  const [activeTabs, setActiveTabs] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!sectionData) return null;

  const handleTabChange = (itemId, tabName) => {
    setActiveTabs((prev) => ({ ...prev, [itemId]: tabName }));
  };

  const copyToClipboard = (text, id) => {
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    showToast('Copied to clipboard!');
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div>
      <div className="header-banner">
        <h1 className="header-banner-title">{sectionData.title}</h1>
        <p className="header-banner-desc">{sectionData.subtitle}</p>
      </div>

      {/* Useful Links Section */}
      {sectionData.usefulLinks && sectionData.usefulLinks.length > 0 && (
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
            <BookOpen size={18} />
            Useful Documentation &amp; Resources
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {sectionData.usefulLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-link"
              >
                <span>{link.label}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="section-header">
        <h2 className="section-title">
          <span>
            {sectionData.items?.length || 0}{' '}
            {isSearchMode ? 'Matching Modules Across All Sections' : 'Knowledge Modules'}
          </span>
        </h2>

        {isSearchMode && onClearSearch && (
          <button type="button" className="btn btn-outline" onClick={onClearSearch}>
            <X size={15} />
            <span>Clear Search</span>
          </button>
        )}
      </div>

      {isSearchMode && (!sectionData.items || sectionData.items.length === 0) && (
        <div className="glass-card empty-search-state">
          <SearchX size={36} color="var(--text-dim)" />
          <h3>No matching modules found</h3>
          <p>Try searching for another command, concept, or tool (e.g., curl, rebase, BigQuery, ADK, SQL, Docker).</p>
          {onClearSearch && (
            <button type="button" className="btn btn-primary" onClick={onClearSearch}>
              Return to Section
            </button>
          )}
        </div>
      )}

      {sectionData.items?.map((item) => {
        const cardKey = item.sectionId ? `${item.sectionId}-${item.id}` : item.id;
        const currentTab = activeTabs[cardKey] || 'overview';

        return (
          <Card3D key={cardKey} id={`topic-${item.id}`} className="command-card" intensity={6}>
            <div className="command-header">
              <div className="command-name">
                <Terminal size={18} style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>{item.name}</span>
              </div>

              <div className="command-badges">
                {isSearchMode && item.sectionId && onJumpToSection && (
                  <button
                    type="button"
                    className="section-jump-badge"
                    onClick={() => onJumpToSection(item.sectionId, item.id)}
                    title={`Jump to ${item.sectionLabel}`}
                  >
                    <span>{item.sectionLabel}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                )}
                <span className="tag-badge">{item.category}</span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="tabs-nav" role="tablist" aria-label={`${item.name} details`}>
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'overview'}
                className={`tab-btn ${currentTab === 'overview' ? 'active' : ''}`}
                onClick={() => handleTabChange(cardKey, 'overview')}
              >
                Why &amp; Outcome
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'syntax'}
                className={`tab-btn ${currentTab === 'syntax' ? 'active' : ''}`}
                onClick={() => handleTabChange(cardKey, 'syntax')}
              >
                Command Syntax &amp; Examples
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'output'}
                className={`tab-btn ${currentTab === 'output' ? 'active' : ''}`}
                onClick={() => handleTabChange(cardKey, 'output')}
              >
                Sample Terminal Output
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'scenarios'}
                className={`tab-btn ${currentTab === 'scenarios' ? 'active' : ''}`}
                onClick={() => handleTabChange(cardKey, 'scenarios')}
              >
                Use Cases &amp; Scenarios
              </button>
            </div>

            {/* Tab Contents */}
            <div className="tab-content" role="tabpanel">
              {currentTab === 'overview' && (
                <div>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '0.4rem', fontSize: '0.95rem' }}>What is it?</h4>
                    <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{item.summary}</p>
                  </div>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <h4 style={{ color: 'var(--accent-amber)', marginBottom: '0.4rem', fontSize: '0.95rem' }}>Why are we doing this?</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.why}</p>
                  </div>

                  <div>
                    <h4 style={{ color: 'var(--accent-green)', marginBottom: '0.4rem', fontSize: '0.95rem' }}>What is the outcome?</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.outcome}</p>
                  </div>
                </div>
              )}

              {currentTab === 'syntax' && (
                <div>
                  <div style={{ marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 600 }}>GENERAL SYNTAX:</span>
                    <div className="code-block">
                      <button
                        type="button"
                        className="code-copy-btn"
                        onClick={() => copyToClipboard(item.syntax, `${cardKey}-syntax`)}
                      >
                        {copiedId === `${cardKey}-syntax` ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedId === `${cardKey}-syntax` ? 'Copied' : 'Copy'}</span>
                      </button>
                      {item.syntax}
                    </div>
                  </div>

                  {item.examples?.map((ex, idx) => (
                    <div key={idx} style={{ marginTop: '1.25rem' }}>
                      <h4 style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                        💡 {ex.title}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.4rem' }}>
                        {ex.explanation}
                      </p>
                      <div className="code-block">
                        <button
                          type="button"
                          className="code-copy-btn"
                          onClick={() => copyToClipboard(ex.command, `${cardKey}-ex-${idx}`)}
                        >
                          {copiedId === `${cardKey}-ex-${idx}` ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedId === `${cardKey}-ex-${idx}` ? 'Copied' : 'Copy'}</span>
                        </button>
                        {ex.command}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {currentTab === 'output' && (
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 600 }}>EXPECTED TERMINAL RESPONSE:</span>
                  <div className="code-block" style={{ background: '#030712', color: '#34d399', borderColor: 'rgba(52, 211, 153, 0.3)' }}>
                    <button
                      type="button"
                      className="code-copy-btn"
                      onClick={() => copyToClipboard(item.sampleOutput, `${cardKey}-output`)}
                    >
                      {copiedId === `${cardKey}-output` ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedId === `${cardKey}-output` ? 'Copied' : 'Copy'}</span>
                    </button>
                    {item.sampleOutput}
                  </div>
                </div>
              )}

              {currentTab === 'scenarios' && (
                <div>
                  <h4 style={{ fontSize: '0.95rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>Real-World Engineering Use Cases</h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {item.useCases?.map((uc, uIdx) => (
                      <li key={uIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: 'var(--text-muted)' }}>
                        <CheckCircle2 size={16} color="var(--accent-green)" style={{ flexShrink: 0, marginTop: '0.15rem' }} aria-hidden="true" />
                        <span>{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card3D>
        );
      })}
    </div>
  );
}
