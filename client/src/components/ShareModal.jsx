import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { Avatar } from './Avatar';
import { CheckIcon, CloseIcon, LinkIcon, LockIcon, PeopleIcon } from './Icons';

export default function ShareModal({ doc, people, onShared, onClose }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    const target = email.trim();
    if (!target) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const updated = await api(`/documents/${doc._id}/share`, {
        method: 'POST',
        body: { email: target },
      });
      onShared(updated.sharedWith);
      setEmail('');
      setNotice(`Shared with ${target}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy link. Copy the address bar URL instead.');
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal-card share-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-modal-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="share-modal-title">Share “{doc.title || 'Untitled document'}”</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
            <CloseIcon size={20} />
          </button>
        </div>

        {doc.isOwner && (
          <form className="share-form" onSubmit={submit}>
            <input
              type="email"
              className="share-input"
              placeholder="Add people by email (e.g. priya@demo.com)"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              autoFocus
              required
            />
            <button type="submit" className="btn-blue" disabled={busy || !email.trim()}>
              {busy ? 'Sharing…' : 'Send'}
            </button>
          </form>
        )}

        {error && <p className="modal-feedback error">{error}</p>}
        {notice && <p className="modal-feedback success">{notice}</p>}

        <div className="share-section">
          <h3>People with access</h3>
          <div className="share-person">
            <Avatar name={doc.owner.name} email={doc.owner.email} size={36} />
            <div className="share-person-info">
              <div className="share-person-name">
                {doc.owner.name} {doc.isOwner && <span className="muted">(you)</span>}
              </div>
              <div className="share-person-email">{doc.owner.email}</div>
            </div>
            <span className="share-role">Owner</span>
          </div>

          {people.map((person) => (
            <div className="share-person" key={person._id || person.email}>
              <Avatar name={person.name} email={person.email} size={36} />
              <div className="share-person-info">
                <div className="share-person-name">{person.name}</div>
                <div className="share-person-email">{person.email}</div>
              </div>
              <span className="share-role">Editor</span>
            </div>
          ))}
        </div>

        <div className="share-access-note">
          <span className="share-access-icon">
            {people.length > 0 ? <PeopleIcon size={18} /> : <LockIcon size={18} />}
          </span>
          <div>
            <div className="share-access-title">
              {people.length > 0 ? 'Shared' : 'Restricted'}
            </div>
            <div className="share-access-sub">
              {people.length > 0
                ? 'Only people listed above can open and edit this document'
                : 'Only you can open this document'}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-outline-pill" onClick={copyLink}>
            {copied ? <CheckIcon size={16} /> : <LinkIcon size={16} />}
            <span>{copied ? 'Link copied' : 'Copy link'}</span>
          </button>
          <button type="button" className="btn-blue" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
