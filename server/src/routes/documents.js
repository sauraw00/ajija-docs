import { Router } from 'express';
import multer from 'multer';
import mongoose from 'mongoose';
import Document from '../models/Document.js';
import User from '../models/User.js';
import { canAccess, isOwner } from '../utils/access.js';
import { clean, fileToHtml } from '../utils/content.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 1024 * 1024 } });
const fail = (res, status, message) => res.status(status).json({ message });

router.get('/', async (req, res) => {
  const docs = await Document.find({ $or: [{ owner: req.userId }, { sharedWith: req.userId }] })
    .select('-content').populate('owner', 'name').sort('-updatedAt');
  res.json(docs);
});
router.post('/', async (req, res) => res.status(201).json(await Document.create({ owner: req.userId })));
router.post('/import', upload.single('file'), async (req, res) => {
  if (!req.file) return fail(res, 400, 'Choose a file to upload');
  const { originalname, buffer } = req.file;
  const title = originalname.replace(/\.(txt|md)$/i, '').trim().slice(0, 120) || 'Untitled document';
  const doc = await Document.create({
    owner: req.userId,
    title,
    content: fileToHtml(originalname, buffer.toString('utf8')),
  });
  res.status(201).json(doc);
});

router.param('id', async (req, res, next, id) => {
  const doc = mongoose.isValidObjectId(id) && await Document.findById(id);
  if (!doc || !canAccess(doc, req.userId)) return fail(res, 404, 'Document not found');
  req.doc = doc;
  next();
});
const view = async (doc, userId) => {
  await doc.populate('owner sharedWith', 'name email');
  return { ...doc.toObject(), isOwner: isOwner(doc, userId) };
};
router.get('/:id', async (req, res) => res.json(await view(req.doc, req.userId)));
router.patch('/:id', async (req, res) => {
  const { title, content } = req.body ?? {};
  if (typeof title === 'string') req.doc.title = title.trim().slice(0, 120) || 'Untitled document';
  if (typeof content === 'string') req.doc.content = clean(content);
  await req.doc.save();
  res.json({ updatedAt: req.doc.updatedAt });
});
router.post('/:id/share', async (req, res) => {
  if (!isOwner(req.doc, req.userId)) return fail(res, 403, 'Only the owner can share');
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  if (!email) return fail(res, 400, 'Enter an email address');
  const user = await User.findOne({ email });
  if (!user) return fail(res, 404, 'No user with that email');
  if (user.id === req.userId) return fail(res, 400, 'You already own this document');
  req.doc.sharedWith.addToSet(user._id);
  await req.doc.save();
  res.json(await view(req.doc, req.userId));
});
export default router;
