import { useEffect, useRef, useState } from 'react';
import {
  UndoIcon,
  RedoIcon,
  PrintIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikeIcon,
  CodeIcon,
  BulletListIcon,
  NumberListIcon,
  QuoteIcon,
  CodeBlockIcon,
  HorizontalRuleIcon,
  ClearFormatIcon,
  ChevronDownIcon,
  CheckIcon,
  OutlineIcon,
  ExpandIcon,
  CollapseIcon,
} from './Icons';

const STYLES = [
  { level: 0, label: 'Normal text', className: 'style-opt-p' },
  { level: 1, label: 'Heading 1', className: 'style-opt-h1' },
  { level: 2, label: 'Heading 2', className: 'style-opt-h2' },
  { level: 3, label: 'Heading 3', className: 'style-opt-h3' },
];

const ZOOMS = [75, 90, 100, 125, 150];

export default function Toolbar({
  editor,
  zoom,
  onZoom,
  showOutline,
  onToggleOutline,
  focusMode,
  onToggleFocus,
}) {
  const [openMenu, setOpenMenu] = useState(null); // 'style' | 'zoom' | null
  const ref = useRef(null);

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  const c = () => editor.chain().focus();
  const level = [1, 2, 3].find((l) => editor.isActive('heading', { level: l })) || 0;
  const activeStyle = STYLES.find((s) => s.level === level) || STYLES[0];

  const preventFocusLoss = (e) => e.preventDefault();

  const ToolBtn = ({ title, active, disabled, onClick, children }) => (
    <button
      type="button"
      className="tool-btn"
      title={title}
      aria-label={title}
      aria-pressed={active === undefined ? undefined : active}
      disabled={disabled}
      onMouseDown={preventFocusLoss}
      onClick={onClick}
    >
      {children}
    </button>
  );

  return (
    <div className="toolbar" role="toolbar" aria-label="Formatting toolbar" ref={ref}>
      <div className="toolbar-scroll">
        <ToolBtn
          title="Undo (Ctrl+Z)"
          disabled={!editor.can().undo()}
          onClick={() => c().undo().run()}
        >
          <UndoIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Redo (Ctrl+Y)"
          disabled={!editor.can().redo()}
          onClick={() => c().redo().run()}
        >
          <RedoIcon size={18} />
        </ToolBtn>
        <ToolBtn title="Print (Ctrl+P)" onClick={() => window.print()}>
          <PrintIcon size={18} />
        </ToolBtn>

        <span className="tool-sep" aria-hidden="true" />

        <div className="tool-dropdown">
          <button
            type="button"
            className="tool-select tool-select-zoom"
            title="Zoom"
            aria-label="Zoom level"
            aria-expanded={openMenu === 'zoom'}
            onMouseDown={preventFocusLoss}
            onClick={() => setOpenMenu(openMenu === 'zoom' ? null : 'zoom')}
          >
            <span>{zoom}%</span>
            <ChevronDownIcon size={14} />
          </button>
          {openMenu === 'zoom' && (
            <div className="dropdown-menu dropdown-menu-narrow" role="menu">
              {ZOOMS.map((z) => (
                <button
                  type="button"
                  key={z}
                  className="dropdown-item"
                  role="menuitemradio"
                  aria-checked={zoom === z}
                  onMouseDown={preventFocusLoss}
                  onClick={() => {
                    onZoom(z);
                    setOpenMenu(null);
                  }}
                >
                  <span className="dropdown-check">{zoom === z && <CheckIcon size={14} />}</span>
                  <span>{z}%</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <span className="tool-sep" aria-hidden="true" />

        <div className="tool-dropdown">
          <button
            type="button"
            className="tool-select tool-select-style"
            title="Styles"
            aria-label="Text style"
            aria-expanded={openMenu === 'style'}
            onMouseDown={preventFocusLoss}
            onClick={() => setOpenMenu(openMenu === 'style' ? null : 'style')}
          >
            <span className="tool-select-text">{activeStyle.label}</span>
            <ChevronDownIcon size={14} />
          </button>
          {openMenu === 'style' && (
            <div className="dropdown-menu dropdown-menu-styles" role="menu">
              {STYLES.map((s) => (
                <button
                  type="button"
                  key={s.level}
                  className="dropdown-item dropdown-item-style"
                  role="menuitemradio"
                  aria-checked={level === s.level}
                  onMouseDown={preventFocusLoss}
                  onClick={() => {
                    (s.level ? c().setHeading({ level: s.level }) : c().setParagraph()).run();
                    setOpenMenu(null);
                  }}
                >
                  <span className="dropdown-check">{level === s.level && <CheckIcon size={15} />}</span>
                  <span className={s.className}>{s.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <span className="tool-sep" aria-hidden="true" />

        <ToolBtn
          title="Bold (Ctrl+B)"
          active={editor.isActive('bold')}
          onClick={() => c().toggleBold().run()}
        >
          <BoldIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Italic (Ctrl+I)"
          active={editor.isActive('italic')}
          onClick={() => c().toggleItalic().run()}
        >
          <ItalicIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Underline (Ctrl+U)"
          active={editor.isActive('underline')}
          onClick={() => c().toggleUnderline().run()}
        >
          <UnderlineIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Strikethrough (Ctrl+Shift+S)"
          active={editor.isActive('strike')}
          onClick={() => c().toggleStrike().run()}
        >
          <StrikeIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Inline code"
          active={editor.isActive('code')}
          onClick={() => c().toggleCode().run()}
        >
          <CodeIcon size={18} />
        </ToolBtn>

        <span className="tool-sep" aria-hidden="true" />

        <ToolBtn
          title="Bulleted list (Ctrl+Shift+8)"
          active={editor.isActive('bulletList')}
          onClick={() => c().toggleBulletList().run()}
        >
          <BulletListIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Numbered list (Ctrl+Shift+7)"
          active={editor.isActive('orderedList')}
          onClick={() => c().toggleOrderedList().run()}
        >
          <NumberListIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Quote block"
          active={editor.isActive('blockquote')}
          onClick={() => c().toggleBlockquote().run()}
        >
          <QuoteIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Code block"
          active={editor.isActive('codeBlock')}
          onClick={() => c().toggleCodeBlock().run()}
        >
          <CodeBlockIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title="Horizontal line"
          onClick={() => c().setHorizontalRule().run()}
        >
          <HorizontalRuleIcon size={18} />
        </ToolBtn>

        <span className="tool-sep" aria-hidden="true" />

        <ToolBtn
          title="Clear formatting"
          onClick={() => c().unsetAllMarks().clearNodes().run()}
        >
          <ClearFormatIcon size={18} />
        </ToolBtn>
      </div>

      <div className="toolbar-end">
        <ToolBtn
          title={showOutline ? 'Hide outline' : 'Show outline'}
          active={showOutline}
          onClick={onToggleOutline}
        >
          <OutlineIcon size={18} />
        </ToolBtn>
        <ToolBtn
          title={focusMode ? 'Show menus' : 'Hide menus'}
          active={focusMode}
          onClick={onToggleFocus}
        >
          {focusMode ? <CollapseIcon size={18} /> : <ExpandIcon size={18} />}
        </ToolBtn>
      </div>
    </div>
  );
}
