import { useEffect, useRef, useState } from 'react';
import { CheckIcon } from './Icons';

export default function MenuBar({
  editor,
  isOwner,
  showRuler,
  showOutline,
  focusMode,
  zoom,
  onNewDoc,
  onFocusTitle,
  onOpenShare,
  onDownloadHtml,
  onDownloadTxt,
  onBackHome,
  onToggleRuler,
  onToggleOutline,
  onToggleFocus,
  onZoom,
  onOpenWordCount,
  onOpenShortcuts,
}) {
  const [active, setActive] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const onDown = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) setActive(null);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [active]);

  const c = () => editor.chain().focus();
  const run = (fn) => () => {
    setActive(null);
    fn();
  };

  const today = () =>
    new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });

  const menus = [
    {
      name: 'File',
      items: [
        { label: 'New document', action: onNewDoc },
        { label: 'Open home', action: onBackHome },
        { sep: true },
        { label: isOwner ? 'Share' : 'View access', action: onOpenShare },
        { label: 'Rename', action: onFocusTitle },
        { sep: true },
        { label: 'Download as HTML (.html)', action: onDownloadHtml },
        { label: 'Download as Plain text (.txt)', action: onDownloadTxt },
        { sep: true },
        { label: 'Print', shortcut: 'Ctrl+P', action: () => window.print() },
      ],
    },
    {
      name: 'Edit',
      items: [
        { label: 'Undo', shortcut: 'Ctrl+Z', disabled: !editor.can().undo(), action: () => c().undo().run() },
        { label: 'Redo', shortcut: 'Ctrl+Y', disabled: !editor.can().redo(), action: () => c().redo().run() },
        { sep: true },
        { label: 'Select all', shortcut: 'Ctrl+A', action: () => c().selectAll().run() },
      ],
    },
    {
      name: 'View',
      items: [
        { label: 'Show ruler', checked: showRuler, action: onToggleRuler },
        { label: 'Show outline', checked: showOutline, action: onToggleOutline },
        { label: 'Compact mode', checked: focusMode, action: onToggleFocus },
        { sep: true },
        ...[75, 90, 100, 125, 150].map((z) => ({
          label: `Zoom ${z}%`,
          checked: zoom === z,
          action: () => onZoom(z),
        })),
      ],
    },
    {
      name: 'Insert',
      items: [
        { label: 'Horizontal line', action: () => c().setHorizontalRule().run() },
        { label: 'Quote block', action: () => c().toggleBlockquote().run() },
        { label: 'Code block', action: () => c().toggleCodeBlock().run() },
        { sep: true },
        { label: 'Current date', action: () => c().insertContent(today()).run() },
      ],
    },
    {
      name: 'Format',
      items: [
        { label: 'Bold', shortcut: 'Ctrl+B', checked: editor.isActive('bold'), action: () => c().toggleBold().run() },
        { label: 'Italic', shortcut: 'Ctrl+I', checked: editor.isActive('italic'), action: () => c().toggleItalic().run() },
        { label: 'Underline', shortcut: 'Ctrl+U', checked: editor.isActive('underline'), action: () => c().toggleUnderline().run() },
        { label: 'Strikethrough', checked: editor.isActive('strike'), action: () => c().toggleStrike().run() },
        { label: 'Inline code', checked: editor.isActive('code'), action: () => c().toggleCode().run() },
        { sep: true },
        { label: 'Normal text', checked: !editor.isActive('heading'), action: () => c().setParagraph().run() },
        { label: 'Heading 1', checked: editor.isActive('heading', { level: 1 }), action: () => c().setHeading({ level: 1 }).run() },
        { label: 'Heading 2', checked: editor.isActive('heading', { level: 2 }), action: () => c().setHeading({ level: 2 }).run() },
        { label: 'Heading 3', checked: editor.isActive('heading', { level: 3 }), action: () => c().setHeading({ level: 3 }).run() },
        { sep: true },
        { label: 'Bulleted list', checked: editor.isActive('bulletList'), action: () => c().toggleBulletList().run() },
        { label: 'Numbered list', checked: editor.isActive('orderedList'), action: () => c().toggleOrderedList().run() },
        { sep: true },
        { label: 'Clear formatting', action: () => c().unsetAllMarks().clearNodes().run() },
      ],
    },
    {
      name: 'Tools',
      items: [
        { label: 'Word count', shortcut: 'Ctrl+Shift+C', action: onOpenWordCount },
      ],
    },
    {
      name: 'Help',
      items: [
        { label: 'Keyboard shortcuts', action: onOpenShortcuts },
      ],
    },
  ];

  return (
    <nav className="menubar" aria-label="Document menu" ref={barRef}>
      {menus.map((menu) => {
        const isOpen = active === menu.name;
        return (
          <div key={menu.name} className="menubar-group">
            <button
              type="button"
              className={`menubar-btn ${isOpen ? 'is-open' : ''}`}
              aria-expanded={isOpen}
              aria-haspopup="menu"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setActive(isOpen ? null : menu.name)}
              onMouseEnter={() => {
                if (active && active !== menu.name) setActive(menu.name);
              }}
            >
              {menu.name}
            </button>
            {isOpen && (
              <div className="dropdown-menu menubar-dropdown" role="menu">
                {menu.items.map((item, idx) =>
                  item.sep ? (
                    <div key={`sep-${idx}`} className="dropdown-sep" role="separator" />
                  ) : (
                    <button
                      type="button"
                      key={item.label}
                      className="dropdown-item"
                      role="menuitem"
                      disabled={item.disabled}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={run(item.action)}
                    >
                      <span className="dropdown-check">{item.checked && <CheckIcon size={14} />}</span>
                      <span className="dropdown-label">{item.label}</span>
                      {item.shortcut && <span className="dropdown-shortcut">{item.shortcut}</span>}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
