import { useEffect } from 'react';
import { getTextStats } from '../utils/templates';
import { CloseIcon } from './Icons';

export function WordCountDialog({ editor, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const stats = getTextStats(editor);
  const rows = [
    ['Pages (est.)', stats.pages],
    ['Words', stats.words],
    ['Characters', stats.characters],
    ['Characters excluding spaces', stats.charsNoSpaces],
  ];

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal-card compact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wc-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="wc-title">Word count</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
            <CloseIcon size={20} />
          </button>
        </div>
        <div className="stats-list">
          {rows.map(([label, value]) => (
            <div className="stats-row" key={label}>
              <span>{label}</span>
              <strong>{value.toLocaleString()}</strong>
            </div>
          ))}
        </div>
        <div className="modal-footer modal-footer-end">
          <button type="button" className="btn-blue" onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}

const SHORTCUTS = [
  ['Save now', 'Ctrl + S'],
  ['Undo', 'Ctrl + Z'],
  ['Redo', 'Ctrl + Y'],
  ['Bold', 'Ctrl + B'],
  ['Italic', 'Ctrl + I'],
  ['Underline', 'Ctrl + U'],
  ['Strikethrough', 'Ctrl + Shift + S'],
  ['Bulleted list', 'Ctrl + Shift + 8'],
  ['Numbered list', 'Ctrl + Shift + 7'],
  ['Word count', 'Ctrl + Shift + C'],
  ['Print', 'Ctrl + P'],
];

export function ShortcutsDialog({ onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal-card compact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="shortcuts-title">Keyboard shortcuts</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
            <CloseIcon size={20} />
          </button>
        </div>
        <div className="stats-list">
          {SHORTCUTS.map(([label, keys]) => (
            <div className="stats-row" key={label}>
              <span>{label}</span>
              <kbd className="kbd">{keys}</kbd>
            </div>
          ))}
        </div>
        <div className="modal-footer modal-footer-end">
          <button type="button" className="btn-blue" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
