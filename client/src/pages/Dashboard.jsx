import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { Avatar } from '../components/Avatar';
import {
  ChevronDownIcon,
  CloseIcon,
  DocsLogo,
  DocsMiniIcon,
  GridViewIcon,
  ListViewIcon,
  PeopleIcon,
  PlusColorIcon,
  SearchIcon,
  SignOutIcon,
  SortIcon,
  UploadIcon,
} from '../components/Icons';
import { TEMPLATES, formatDocDate } from '../utils/templates';

function TemplatePreview({ kind }) {
  if (kind === 'meeting') {
    return (
      <div className="tpl-art tpl-meeting" aria-hidden="true">
        <div className="tpl-line tpl-h1 tpl-w60" />
        <div className="tpl-line tpl-xs tpl-w45 tpl-muted" />
        <div className="tpl-rule" />
        <div className="tpl-line tpl-h2 tpl-w35" />
        <div className="tpl-line tpl-xs tpl-w85" />
        <div className="tpl-line tpl-xs tpl-w75" />
        <div className="tpl-line tpl-xs tpl-w65" />
        <div className="tpl-gap" />
        <div className="tpl-line tpl-h2 tpl-w40" />
        <div className="tpl-quote" />
        <div className="tpl-line tpl-xs tpl-w80" />
      </div>
    );
  }
  if (kind === 'proposal') {
    return (
      <div className="tpl-art tpl-proposal" aria-hidden="true">
        <div className="tpl-accent-bar" />
        <div className="tpl-line tpl-h1 tpl-w70 tpl-blue" />
        <div className="tpl-line tpl-xs tpl-w90 tpl-muted" />
        <div className="tpl-gap" />
        <div className="tpl-line tpl-h2 tpl-w35 tpl-blue" />
        <div className="tpl-line tpl-xs tpl-w90" />
        <div className="tpl-line tpl-xs tpl-w80" />
        <div className="tpl-gap" />
        <div className="tpl-line tpl-h2 tpl-w45 tpl-blue" />
        <div className="tpl-line tpl-xs tpl-w85" />
        <div className="tpl-line tpl-xs tpl-w70" />
      </div>
    );
  }
  if (kind === 'letter') {
    return (
      <div className="tpl-art tpl-letter" aria-hidden="true">
        <div className="tpl-line tpl-h2 tpl-w45 tpl-teal" />
        <div className="tpl-line tpl-xs tpl-w55 tpl-muted" />
        <div className="tpl-gap" />
        <div className="tpl-line tpl-xs tpl-w30" />
        <div className="tpl-gap" />
        <div className="tpl-line tpl-xs tpl-w90" />
        <div className="tpl-line tpl-xs tpl-w85" />
        <div className="tpl-line tpl-xs tpl-w90" />
        <div className="tpl-line tpl-xs tpl-w60" />
        <div className="tpl-gap" />
        <div className="tpl-line tpl-xs tpl-w30" />
      </div>
    );
  }
  return (
    <div className="tpl-art tpl-resume" aria-hidden="true">
      <div className="tpl-resume-head">
        <div>
          <div className="tpl-line tpl-h1 tpl-w75" />
          <div className="tpl-line tpl-xs tpl-w90 tpl-muted" />
        </div>
        <span className="tpl-coral-dot" />
      </div>
      <div className="tpl-rule tpl-rule-coral" />
      <div className="tpl-line tpl-h2 tpl-w40 tpl-coral" />
      <div className="tpl-line tpl-xs tpl-w85" />
      <div className="tpl-line tpl-xs tpl-w75" />
      <div className="tpl-gap" />
      <div className="tpl-line tpl-h2 tpl-w45 tpl-coral" />
      <div className="tpl-line tpl-xs tpl-w90" />
      <div className="tpl-line tpl-xs tpl-w65" />
    </div>
  );
}

function DocMiniPreview({ title, isShared }) {
  return (
    <div className="doc-preview" aria-hidden="true">
      <div className="doc-preview-inner">
        <div className="doc-pv-title">{title}</div>
        <div className="doc-pv-line w90" />
        <div className="doc-pv-line w80" />
        <div className="doc-pv-line w95" />
        <div className="doc-pv-line w60" />
        <div className="doc-pv-gap" />
        <div className="doc-pv-line w45 strong" />
        <div className="doc-pv-line w85" />
        <div className="doc-pv-line w75" />
        <div className="doc-pv-line w50" />
      </div>
      {isShared && (
        <span className="doc-preview-badge" title="Shared document">
          <PeopleIcon size={13} />
        </span>
      )}
    </div>
  );
}

export default function Dashboard({ user, onLogout }) {
  const [docs, setDocs] = useState(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'mine' | 'shared'
  const [sort, setSort] = useState('updated'); // 'updated' | 'title'
  const [view, setView] = useState(() => localStorage.getItem('docs_view') || 'grid');
  const [busyId, setBusyId] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const fileRef = useRef(null);
  const accountRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    api('/documents').then(setDocs, (e) => setError(e.message));
  }, []);

  useEffect(() => {
    localStorage.setItem('docs_view', view);
  }, [view]);

  useEffect(() => {
    if (!accountOpen) return;
    const onDown = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setAccountOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [accountOpen]);

  const createFromTemplate = async (tpl) => {
    if (busyId) return;
    setError('');
    setBusyId(tpl.id);
    try {
      const doc = await api('/documents', { method: 'POST' });
      if (!tpl.isBlank && tpl.content) {
        await api(`/documents/${doc._id}`, {
          method: 'PATCH',
          body: { title: tpl.title, content: tpl.content },
        });
      }
      navigate(`/documents/${doc._id}`);
    } catch (err) {
      setError(err.message);
      setBusyId('');
    }
  };

  const uploadFile = async (file) => {
    if (!file) return;
    if (!/\.(txt|md)$/i.test(file.name)) {
      setError('Only .txt and .md files are supported.');
      return;
    }
    if (file.size > 1024 * 1024) {
      setError('File exceeds the 1 MB upload limit.');
      return;
    }
    setError('');
    setBusyId('upload');
    const body = new FormData();
    body.append('file', file);
    try {
      const doc = await api('/documents/import', { method: 'POST', body });
      navigate(`/documents/${doc._id}`);
    } catch (err) {
      setError(err.message);
      setBusyId('');
    }
  };

  const onFileInput = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    uploadFile(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const visibleDocs = useMemo(() => {
    if (!docs) return [];
    const q = query.trim().toLowerCase();
    return docs
      .filter((d) => {
        if (filter === 'mine' && d.owner._id !== user.id) return false;
        if (filter === 'shared' && d.owner._id === user.id) return false;
        if (!q) return true;
        return (
          d.title.toLowerCase().includes(q) ||
          (d.owner?.name || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sort === 'title'
          ? a.title.localeCompare(b.title)
          : new Date(b.updatedAt) - new Date(a.updatedAt)
      );
  }, [docs, filter, query, sort, user.id]);

  return (
    <div
      className={`dash ${dragOver ? 'is-dragover' : ''}`}
      onDragOver={(e) => {
        e.preventDefault();
        if (!dragOver) setDragOver(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setDragOver(false);
      }}
      onDrop={onDrop}
    >
      <header className="dash-header">
        <Link to="/" className="brand-link" aria-label="AJAIJA docs Home">
          <DocsLogo size={38} />
          <span className="brand-text">AJAIJA docs</span>
        </Link>

        <div className="dash-search" role="search">
          <SearchIcon size={19} className="dash-search-icon" />
          <input
            type="search"
            placeholder="Search"
            aria-label="Search documents"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="icon-btn icon-btn-sm"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <CloseIcon size={16} />
            </button>
          )}
        </div>

        <div className="dash-user" ref={accountRef}>
          <button
            type="button"
            className="avatar-btn"
            aria-label="Account menu"
            aria-expanded={accountOpen}
            onClick={() => setAccountOpen((v) => !v)}
          >
            <Avatar name={user.name} email={user.email} size={34} />
          </button>
          {accountOpen && (
            <div className="account-popover" role="menu">
              <div className="account-popover-head">
                <Avatar name={user.name} email={user.email} size={44} />
                <div>
                  <div className="account-name">{user.name}</div>
                  <div className="account-email">{user.email}</div>
                </div>
              </div>
              <button type="button" className="account-signout" role="menuitem" onClick={onLogout}>
                <SignOutIcon size={17} />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <section className="template-band" aria-label="Start a new document">
        <div className="dash-container">
          <div className="template-band-head">
            <h2>Start a new document</h2>
            <div className="template-band-actions">
              <button
                type="button"
                className="btn-upload"
                disabled={Boolean(busyId)}
                title="Import a .txt or .md file (max 1 MB) as a new document"
                onClick={() => fileRef.current?.click()}
              >
                <UploadIcon size={16} />
                <span>{busyId === 'upload' ? 'Importing…' : 'Upload .txt / .md (max 1 MB)'}</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".txt,.md"
                hidden
                onChange={onFileInput}
              />
            </div>
          </div>

          <div className="template-grid">
            {TEMPLATES.map((tpl) => (
              <button
                type="button"
                key={tpl.id}
                className={`template-card ${busyId === tpl.id ? 'is-busy' : ''}`}
                disabled={Boolean(busyId)}
                onClick={() => createFromTemplate(tpl)}
              >
                <div className="template-thumb">
                  {tpl.isBlank ? <PlusColorIcon size={46} /> : <TemplatePreview kind={tpl.preview} />}
                </div>
                <span className="template-label">{tpl.label}</span>
                {tpl.subtitle && <span className="template-sub">{tpl.subtitle}</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="recent-section">
        <div className="dash-container">
          {error && (
            <div className="dash-alert" role="alert">
              <span>{error}</span>
              <button
                type="button"
                className="icon-btn icon-btn-sm"
                aria-label="Dismiss error"
                onClick={() => setError('')}
              >
                <CloseIcon size={16} />
              </button>
            </div>
          )}

          <div className="recent-toolbar">
            <h2>Recent documents</h2>

            <div className="recent-controls">
              <div className="select-wrap">
                <select
                  aria-label="Filter by owner"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">Owned by anyone</option>
                  <option value="mine">Owned by me</option>
                  <option value="shared">Not owned by me</option>
                </select>
                <ChevronDownIcon size={14} className="select-chevron" />
              </div>

              <button
                type="button"
                className="icon-btn"
                title={view === 'grid' ? 'List view' : 'Grid view'}
                aria-label={view === 'grid' ? 'Switch to list view' : 'Switch to grid view'}
                onClick={() => setView((v) => (v === 'grid' ? 'list' : 'grid'))}
              >
                {view === 'grid' ? <ListViewIcon size={20} /> : <GridViewIcon size={20} />}
              </button>

              <button
                type="button"
                className="icon-btn"
                title={sort === 'updated' ? 'Sorted by last modified (click for title)' : 'Sorted by title (click for last modified)'}
                aria-label="Toggle sort order"
                onClick={() => setSort((s) => (s === 'updated' ? 'title' : 'updated'))}
              >
                <SortIcon size={20} />
              </button>
            </div>
          </div>

          {!docs ? (
            <div className="skeleton-grid" aria-label="Loading documents">
              {[0, 1, 2, 3].map((i) => (
                <div className="skeleton-card" key={i}>
                  <div className="skeleton-thumb shimmer" />
                  <div className="skeleton-line shimmer" />
                  <div className="skeleton-line short shimmer" />
                </div>
              ))}
            </div>
          ) : visibleDocs.length === 0 ? (
            <div className="empty-state">
              <DocsLogo size={52} className="empty-logo" />
              <h3>{query ? 'No matching documents' : 'No documents yet'}</h3>
              <p>
                {query
                  ? `No documents match “${query}”. Try a different search or filter.`
                  : 'Create a blank document, choose a template above, or drop a .txt / .md file here.'}
              </p>
              {query ? (
                <button type="button" className="btn-outline-pill" onClick={() => setQuery('')}>
                  Clear search
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-blue"
                  onClick={() => createFromTemplate(TEMPLATES[0])}
                >
                  Create blank document
                </button>
              )}
            </div>
          ) : view === 'grid' ? (
            <div className="docs-grid">
              {visibleDocs.map((d) => {
                const isMine = d.owner._id === user.id;
                const isShared = !isMine || (d.sharedWith && d.sharedWith.length > 0);
                return (
                  <Link className="doc-card" key={d._id} to={`/documents/${d._id}`}>
                    <DocMiniPreview title={d.title} isShared={isShared} />
                    <div className="doc-card-footer">
                      <div className="doc-card-title" title={d.title}>
                        {d.title}
                      </div>
                      <div className="doc-card-meta">
                        <DocsMiniIcon size={17} />
                        {isShared && (
                          <PeopleIcon size={14} className="doc-meta-shared" />
                        )}
                        <span className="doc-card-date">
                          {isMine
                            ? isShared
                              ? 'Owned · Shared'
                              : 'Owned by me'
                            : `Shared by ${d.owner.name}`}{' '}
                          · {formatDocDate(d.updatedAt)}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="docs-list">
              <div className="docs-list-head">
                <span>Name</span>
                <span>Owner</span>
                <span>Last modified</span>
              </div>
              {visibleDocs.map((d) => {
                const isMine = d.owner._id === user.id;
                const isShared = !isMine || (d.sharedWith && d.sharedWith.length > 0);
                return (
                  <Link className="docs-list-row" key={d._id} to={`/documents/${d._id}`}>
                    <span className="docs-list-name">
                      <DocsMiniIcon size={20} />
                      <span className="docs-list-title">{d.title}</span>
                      {isShared && (
                        <PeopleIcon size={15} className="doc-meta-shared" title="Shared" />
                      )}
                    </span>
                    <span className="docs-list-owner">
                      {isMine ? 'me' : d.owner.name}
                      {!isMine && <span className="doc-pill doc-pill-shared">Shared</span>}
                      {isMine && isShared && <span className="doc-pill">Shared out</span>}
                    </span>
                    <span className="docs-list-date">{formatDocDate(d.updatedAt)}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {dragOver && (
        <div className="drop-overlay" aria-hidden="true">
          <div className="drop-overlay-card">
            <UploadIcon size={36} />
            <strong>Drop .txt or .md file to import</strong>
            <span>Maximum size 1 MB</span>
          </div>
        </div>
      )}
    </div>
  );
}
