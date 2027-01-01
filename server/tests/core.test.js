import test from 'node:test';
import assert from 'node:assert/strict';
import { canAccess, isOwner } from '../src/utils/access.js';
import { clean, fileToHtml } from '../src/utils/content.js';

test('only the owner and shared users can access a document (string and populated ids)', () => {
  const doc = { owner: { _id: 'owner-1' }, sharedWith: [{ _id: 'user-2' }, 'user-3'] };
  assert.equal(isOwner(doc, 'owner-1'), true);
  assert.equal(isOwner(doc, 'user-2'), false);
  assert.equal(canAccess(doc, 'owner-1'), true);
  assert.equal(canAccess(doc, 'user-2'), true);
  assert.equal(canAccess(doc, 'user-3'), true);
  assert.equal(canAccess(doc, 'intruder-4'), false);
});

test('clean preserves allowed formatting tags and strips scripts and attributes', () => {
  const dirty =
    '<h1 onclick="alert(1)" style="color:red">Title</h1>' +
    '<p><strong>Bold</strong> <em>Italic</em> <u>Under</u> <s>Strike</s> <code>x()</code></p>' +
    '<blockquote>Quote</blockquote><pre><code>line</code></pre><hr>' +
    '<script>evil()</script><img src=x onerror=alert(1)>';
  const result = clean(dirty);
  assert.match(result, /<h1>Title<\/h1>/);
  assert.match(result, /<strong>Bold<\/strong>/);
  assert.match(result, /<em>Italic<\/em>/);
  assert.match(result, /<u>Under<\/u>/);
  assert.match(result, /<s>Strike<\/s>/);
  assert.match(result, /<blockquote>Quote<\/blockquote>/);
  assert.match(result, /<pre><code>line<\/code><\/pre>/);
  assert.match(result, /<hr \/>/);
  assert.doesNotMatch(result, /script|onclick|onerror|style=/i);
});

test('fileToHtml imports markdown and plain text safely and rejects unsupported types', () => {
  const md = fileToHtml('notes.md', '# Heading\n\n- one\n- two\n\n<script>x()</script>');
  assert.match(md, /<h1>Heading<\/h1>/);
  assert.match(md, /<ul>/);
  assert.doesNotMatch(md, /script/i);

  const txt = fileToHtml('draft.TXT', 'Line <1> & "two"\r\nSecond line');
  assert.equal(txt, '<p>Line &lt;1&gt; &amp; "two"</p><p>Second line</p>');

  assert.throws(() => fileToHtml('report.pdf', ''), /Only \.txt and \.md/);
  assert.throws(() => fileToHtml('report.docx', ''), /Only \.txt and \.md/);
});

test('HTTP routes reject unauthenticated access and invalid login payloads cleanly', async () => {
  process.env.MONGODB_URI ||= 'mongodb://127.0.0.1:27017/ajaia-test';
  process.env.JWT_SECRET ||= 'test-secret';
  process.env.DEMO_PASSWORD ||= 'demo123';

  const { default: app } = await import('../src/app.js');
  const server = app.listen(0);
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const docsRes = await fetch(`${base}/api/documents`);
    assert.equal(docsRes.status, 401);

    const loginRes = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: '   ', password: '' }),
    });
    assert.equal(loginRes.status, 400);

    const missingRes = await fetch(`${base}/api/does-not-exist`);
    assert.equal(missingRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
