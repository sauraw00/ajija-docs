// Only uses HTML tags allowed by server/src/utils/content.js:
// p, br, strong, em, u, s, h1, h2, h3, ul, ol, li, blockquote, code, pre, hr

export const TEMPLATES = [
  {
    id: 'blank',
    label: 'Blank document',
    subtitle: '',
    isBlank: true,
    title: null,
    content: null,
  },
  {
    id: 'meeting',
    label: 'Meeting notes',
    subtitle: 'Agenda & action items',
    title: 'Meeting notes',
    preview: 'meeting',
    content: [
      '<h1>Meeting notes</h1>',
      '<p><strong>Date:</strong> ' + new Date().toLocaleDateString(undefined, { dateStyle: 'long' }) + '</p>',
      '<p><strong>Attendees:</strong> Add team members here</p>',
      '<hr>',
      '<h2>Agenda</h2>',
      '<ul><li>Topic 1 — quick status update</li><li>Topic 2 — blockers &amp; open questions</li><li>Topic 3 — next sprint priorities</li></ul>',
      '<h2>Notes</h2>',
      '<p>Capture key discussion points, context, and decisions made during the meeting.</p>',
      '<blockquote>Key takeaway or decision worth highlighting.</blockquote>',
      '<h2>Action items</h2>',
      '<ol><li><strong>Owner:</strong> Describe follow-up task and due date</li><li><strong>Owner:</strong> Share notes with stakeholders</li></ol>',
    ].join(''),
  },
  {
    id: 'proposal',
    label: 'Project proposal',
    subtitle: 'Goals & milestones',
    title: 'Project proposal',
    preview: 'proposal',
    content: [
      '<h1>Project proposal</h1>',
      '<p><em>Brief one-line summary describing the problem and proposed solution.</em></p>',
      '<hr>',
      '<h2>Overview</h2>',
      '<p>Explain why this project matters now and what success looks like for users and the team.</p>',
      '<h2>Goals</h2>',
      '<ul><li>Deliver the core experience on schedule</li><li>Measure impact with clear success metrics</li><li>Keep implementation simple and maintainable</li></ul>',
      '<h2>Milestones</h2>',
      '<ol><li><strong>Phase 1 — Discovery:</strong> Align on requirements and design</li><li><strong>Phase 2 — Build:</strong> Implement and review core features</li><li><strong>Phase 3 — Launch:</strong> Roll out and gather feedback</li></ol>',
    ].join(''),
  },
  {
    id: 'letter',
    label: 'Letter',
    subtitle: 'Clean format',
    title: 'Letter',
    preview: 'letter',
    content: [
      '<p><strong>Your Name</strong><br>Your Title · City, Country<br>email@example.com</p>',
      '<p>' + new Date().toLocaleDateString(undefined, { dateStyle: 'long' }) + '</p>',
      '<p>Dear Recipient,</p>',
      '<p>Opening paragraph explaining the purpose of your letter clearly and concisely.</p>',
      '<p>Share supporting details, key context, or any next steps you would like to highlight.</p>',
      '<p>Thank you for your time and consideration.</p>',
      '<p>Sincerely,<br><strong>Your Name</strong></p>',
    ].join(''),
  },
  {
    id: 'resume',
    label: 'Resume',
    subtitle: 'Coral accent',
    title: 'Resume',
    preview: 'resume',
    content: [
      '<h1>Your Name</h1>',
      '<p>Software Engineer · email@example.com · github.com/yourhandle</p>',
      '<hr>',
      '<h2>Summary</h2>',
      '<p>Product-minded engineer focused on building fast, accessible web applications.</p>',
      '<h2>Experience</h2>',
      '<h3>Senior Engineer — Company Name</h3>',
      '<p><em>2024 – Present</em></p>',
      '<ul><li>Led architecture and delivery of core user-facing workflows</li><li>Improved page load speed and editor responsiveness</li></ul>',
      '<h2>Skills</h2>',
      '<p>JavaScript, TypeScript, React, Node.js, MongoDB, CSS</p>',
    ].join(''),
  },
];

export function formatDocDate(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  const now = new Date();
  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();
  if (sameDay) {
    return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  }
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getTextStats(editor) {
  const text = editor.getText({ blockSeparator: '\n' });
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = text.replace(/\n/g, '').length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const pages = Math.max(1, Math.ceil(words / 275));
  return { words, characters, charsNoSpaces, pages };
}

export function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function safeFileName(title) {
  return (title || 'Untitled document').replace(/[\\/:*?"<>|]+/g, '').trim() || 'Untitled document';
}
