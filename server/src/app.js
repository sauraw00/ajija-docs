import express from 'express';
import path from 'node:path';
import auth from './routes/auth.js';
import documents from './routes/documents.js';
import { requireAuth } from './middleware/auth.js';

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use('/api/auth', auth);
app.use('/api/documents', requireAuth, documents);
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));

const dist = path.resolve(import.meta.dirname, '../../client/dist');
app.use(express.static(dist));
app.get('/{*path}', (req, res) => res.sendFile(path.join(dist, 'index.html')));

app.use((err, req, res, next) => {
  const isSizeLimit = err.name === 'MulterError' && err.code === 'LIMIT_FILE_SIZE';
  const status = err.status ?? (err.name === 'MulterError' || err.name === 'ValidationError' ? 400 : 500);
  if (status === 500) console.error(err);
  const message = isSizeLimit
    ? 'File exceeds the 1 MB upload limit'
    : status === 500
      ? 'Something went wrong'
      : err.message;
  res.status(status).json({ message });
});
export default app;
