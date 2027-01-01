import { CloseIcon } from './Icons';

export default function OutlineSidebar({ editor, onClose }) {
  const headings = [];
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === 'heading') {
      const text = node.textContent.trim();
      if (text) headings.push({ level: node.attrs.level, text, pos });
    }
  });

  const jump = (heading, index) => {
    editor.chain().focus().setTextSelection(heading.pos + 1).run();
    const els = editor.view.dom.querySelectorAll('h1, h2, h3');
    els[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <aside className="outline-sidebar" aria-label="Document outline">
      <div className="outline-header">
        <span>Document outline</span>
        <button type="button" className="icon-btn icon-btn-sm" aria-label="Close outline" onClick={onClose}>
          <CloseIcon size={16} />
        </button>
      </div>
      {headings.length === 0 ? (
        <p className="outline-empty">
          Headings you add to the document will appear here.
        </p>
      ) : (
        <nav className="outline-list">
          {headings.map((h, i) => (
            <button
              type="button"
              key={`${h.pos}-${i}`}
              className={`outline-item outline-level-${h.level}`}
              onClick={() => jump(h, i)}
              title={h.text}
            >
              {h.text}
            </button>
          ))}
        </nav>
      )}
    </aside>
  );
}
