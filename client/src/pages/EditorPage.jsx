import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import { api } from '../api/client';
import { Avatar, AvatarStack } from '../components/Avatar';
import Toolbar from '../components/Toolbar';
import MenuBar from '../components/MenuBar';
import ShareModal from '../components/ShareModal';
import Ruler from '../components/Ruler';
import OutlineSidebar from '../components/OutlineSidebar';
import { ShortcutsDialog, WordCountDialog } from '../components/EditorDialogs';
import {
  CloudErrorIcon,
  CloudSavedIcon,
  CloudSyncIcon,
  DocsLogo,
  LockIcon,
  PeopleIcon,
  SignOutIcon,
} from '../components/Icons';
import { downloadFile, getTextStats, safeFileName } from '../utils/templates';

export default function EditorPage({ user, onLogout }) {
  const { id } = useParams();
  const [doc, setDoc] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setDoc(null);
    setError('');
    api(`/documents/${id}`).then(
      (data) => { if (active) setDoc(data); },
      (e) => { if (active) setError(e.message); }
    );
    return () => { active = false; };
  }, [id]);

  if (error) {
    return (
      <div className="editor-fallback">
        <DocsLogo size={48} />
        <h2>Could not open document</h2>
        <p className="muted">{error}</p>
        <Link to="/" className="btn-blue">Back to documents</Link>
      </div>
    );
  }

  if (!doc) {
    return (
      <div className="editor-loading" aria-label="Opening document">
        <div className="editor-loading-top shimmer" />
        <div className="editor-loading-bar shimmer" />
        <div className="editor-loading-page shimmer" />
      </div>
    );
  }

  return <Editor key={doc._id} doc={doc} user={user} onLogout={onLogout} />;
}

function Editor({ doc, user, onLogout }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(doc.title);
  const [status, setStatus] = useState('saved'); // 'saved' | 'saving' | 'error'
  const [people, setPeople] = useState(doc.sharedWith || []);
  const [zoom, setZoom] = useState(100);
  const [showRuler, setShowRuler] = useState(true);
  const [showOutline, setShowOutline] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [wordCountOpen, setWordCountOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const pending = useRef({});
  const timer = useRef();
  const queue = useRef(Promise.resolve());
  const titleRef = useRef(null);
  const accountRef = useRef(null);

  // Saves run sequentially so an older request can never overwrite a newer one.
  const flush = useCallback(() => {
    clearTimeout(timer.current);
    const body = pending.current;
    if (!Object.keys(body).length) return;
    pending.current = {};
    setStatus('saving');
    queue.current = queue.current
      .then(() => api(`/documents/${doc._id}`, { method: 'PATCH', body }))
      .then(
        () => {
          setStatus(Object.keys(pending.current).length ? 'saving' : 'saved');
        },
        () => {
          pending.current = { ...body, ...pending.current };
          setStatus('error');
        }
      );
  }, [doc._id]);

  const change = useCallback(
    (patch) => {
      Object.assign(pending.current, patch);
      setStatus('saving');
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, 700);
    },
    [flush]
  );

  useEffect(() => () => flush(), [flush]);

  useEffect(() => {
    document.title = `${title || 'Untitled document'} - AJAIJA docs`;
    return () => { document.title = 'AJAIJA docs'; };
  }, [title]);

  useEffect(() => {
    const warn = (e) => {
      if (Object.keys(pending.current).length) e.preventDefault();
    };
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && !e.shiftKey) {
        e.preventDefault();
        flush();
      } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setWordCountOpen(true);
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [flush]);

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

  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: doc.content,
    shouldRerenderOnTransaction: true,
    editorProps: {
      attributes: {
        class: 'doc-editor-prose',
        spellcheck: 'true',
      },
    },
    onUpdate: ({ editor: ed }) => change({ content: ed.getHTML() }),
  });

  const collaborators = useMemo(() => {
    const list = [];
    if (doc.owner) list.push({ ...doc.owner, role: 'Owner' });
    for (const p of people) {
      if (!list.some((x) => x.email === p.email)) {
        list.push({ ...p, role: 'Editor' });
      }
    }
    return list;
  }, [doc.owner, people]);

  const createNewDoc = async () => {
    flush();
    try {
      const next = await api('/documents', { method: 'POST' });
      navigate(`/documents/${next._id}`);
    } catch {
      setStatus('error');
    }
  };

  const downloadHtml = () => {
    if (!editor) return;
    const safeTitle = safeFileName(title);
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${safeTitle}</title><style>body{max-width:720px;margin:48px auto;padding:0 24px;font:11pt/1.5 Arial,sans-serif;color:#1f1f1f}blockquote{border-left:3px solid #dadce0;margin:12px 0;padding:4px 16px;color:#5f6368}pre{background:#f1f3f4;padding:12px;border-radius:6px;overflow:auto}code{background:#f1f3f4;padding:1px 4px;border-radius:3px}</style></head><body>${editor.getHTML()}</body></html>`;
    downloadFile(`${safeTitle}.html`, html, 'text/html;charset=utf-8');
  };

  const downloadTxt = () => {
    if (!editor) return;
    downloadFile(`${safeFileName(title)}.txt`, editor.getText({ blockSeparator: '\n\n' }), 'text/plain;charset=utf-8');
  };

  if (!editor) return null;

  const isEmpty = editor.isEmpty;
  const stats = getTextStats(editor);
  const currentDoc = { ...doc, title };

  return (
    <div className={`editor-shell ${focusMode ? 'is-focus' : ''}`}>
      <div className="editor-chrome">
        {!focusMode && (
          <header className="editor-header">
            <Link to="/" className="editor-logo-link" title="AJAIJA docs home" aria-label="AJAIJA docs home">
              <DocsLogo size={36} />
            </Link>

            <div className="editor-meta">
              <div className="editor-title-row">
                <div className="title-wrap">
                  <span className="title-mirror" aria-hidden="true">
                    {title || 'Untitled document'}
                  </span>
                  <input
                    ref={titleRef}
                    className="title-input"
                    value={title}
                    maxLength={120}
                    aria-label="Document title"
                    placeholder="Untitled document"
                    onChange={(e) => {
                      setTitle(e.target.value);
                      change({ title: e.target.value });
                    }}
                    onBlur={() => {
                      if (!title.trim()) {
                        setTitle('Untitled document');
                        change({ title: 'Untitled document' });
                      }
                    }}
                  />
                </div>

                {status === 'saved' && (
                  <button
                    type="button"
                    className="save-status is-saved"
                    title="All changes saved to database"
                    onClick={flush}
                  >
                    <CloudSavedIcon size={17} />
                    <span>Saved</span>
                  </button>
                )}
                {status === 'saving' && (
                  <span className="save-status is-saving" aria-live="polite">
                    <CloudSyncIcon size={17} />
                    <span>Saving…</span>
                  </span>
                )}
                {status === 'error' && (
                  <button
                    type="button"
                    className="save-status is-error"
                    onClick={flush}
                    title="Retry saving"
                  >
                    <CloudErrorIcon size={17} />
                    <span>Retry save</span>
                  </button>
                )}

                {!doc.isOwner && (
                  <span className="shared-owner-pill" title={`Owned by ${doc.owner.email}`}>
                    Shared by {doc.owner.name}
                  </span>
                )}
              </div>

              <MenuBar
                editor={editor}
                isOwner={doc.isOwner}
                showRuler={showRuler}
                showOutline={showOutline}
                focusMode={focusMode}
                zoom={zoom}
                onNewDoc={createNewDoc}
                onFocusTitle={() => {
                  titleRef.current?.focus();
                  titleRef.current?.select();
                }}
                onOpenShare={() => setShareOpen(true)}
                onDownloadHtml={downloadHtml}
                onDownloadTxt={downloadTxt}
                onBackHome={() => {
                  flush();
                  navigate('/');
                }}
                onToggleRuler={() => setShowRuler((v) => !v)}
                onToggleOutline={() => setShowOutline((v) => !v)}
                onToggleFocus={() => setFocusMode((v) => !v)}
                onZoom={setZoom}
                onOpenWordCount={() => setWordCountOpen(true)}
                onOpenShortcuts={() => setShortcutsOpen(true)}
              />
            </div>

            <div className="editor-actions">
              <AvatarStack people={collaborators} max={3} />

              <button
                type="button"
                className="btn-share"
                onClick={() => setShareOpen(true)}
                title={doc.isOwner ? 'Share with others' : 'View who has access'}
              >
                {people.length > 0 ? <PeopleIcon size={17} /> : <LockIcon size={16} />}
                <span>Share</span>
              </button>

              {user && (
                <div className="dash-user" ref={accountRef}>
                  <button
                    type="button"
                    className="avatar-btn"
                    aria-label="Account menu"
                    aria-expanded={accountOpen}
                    onClick={() => setAccountOpen((v) => !v)}
                  >
                    <Avatar name={user.name} email={user.email} size={32} />
                  </button>
                  {accountOpen && (
                    <div className="account-popover" role="menu">
                      <div className="account-popover-head">
                        <Avatar name={user.name} email={user.email} size={42} />
                        <div>
                          <div className="account-name">{user.name}</div>
                          <div className="account-email">{user.email}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="account-signout"
                        role="menuitem"
                        onClick={() => {
                          flush();
                          onLogout?.();
                        }}
                      >
                        <SignOutIcon size={17} />
                        <span>Sign out</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </header>
        )}

        <Toolbar
          editor={editor}
          zoom={zoom}
          onZoom={setZoom}
          showOutline={showOutline}
          onToggleOutline={() => setShowOutline((v) => !v)}
          focusMode={focusMode}
          onToggleFocus={() => setFocusMode((v) => !v)}
        />

        {showRuler && <Ruler zoom={zoom} />}
      </div>

      <div className="editor-workspace">
        {showOutline && (
          <OutlineSidebar editor={editor} onClose={() => setShowOutline(false)} />
        )}

        <main
          className="editor-canvas"
          onClick={(e) => {
            if (e.target === e.currentTarget) editor.commands.focus('end');
          }}
        >
          <div
            className={`page-sheet ${isEmpty ? 'is-empty' : ''}`}
            style={{ zoom: zoom / 100 }}
          >
            <EditorContent editor={editor} />
          </div>
        </main>
      </div>

      <button
        type="button"
        className="word-count-chip"
        onClick={() => setWordCountOpen(true)}
        title="View word count (Ctrl+Shift+C)"
      >
        {stats.words.toLocaleString()} {stats.words === 1 ? 'word' : 'words'}
      </button>

      {shareOpen && (
        <ShareModal
          doc={currentDoc}
          people={people}
          onShared={(next) => setPeople(next)}
          onClose={() => setShareOpen(false)}
        />
      )}

      {wordCountOpen && (
        <WordCountDialog editor={editor} onClose={() => setWordCountOpen(false)} />
      )}

      {shortcutsOpen && (
        <ShortcutsDialog onClose={() => setShortcutsOpen(false)} />
      )}
    </div>
  );
}
