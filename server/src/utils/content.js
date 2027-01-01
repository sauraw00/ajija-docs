import sanitizeHtml from 'sanitize-html';
import { marked } from 'marked';

export const clean = (html) => sanitizeHtml(html, {
  allowedTags: ['p', 'br', 'strong', 'em', 'u', 's', 'h1', 'h2', 'h3', 'ul', 'ol', 'li', 'blockquote', 'code', 'pre', 'hr'],
  allowedAttributes: {},
});
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function fileToHtml(name, text) {
  if (/\.md$/i.test(name)) return clean(marked.parse(text));
  if (/\.txt$/i.test(name)) return text.split(/\r?\n/).map((l) => `<p>${escape(l)}</p>`).join('');
  throw Object.assign(new Error('Only .txt and .md files are supported'), { status: 400 });
}
