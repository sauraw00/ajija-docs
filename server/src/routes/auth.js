import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';

const router = Router();
router.post('/login', async (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const password = req.body?.password;
  if (!email || typeof password !== 'string' || !password)
    return res.status(400).json({ message: 'Email and password are required' });
  const user = await User.findOne({ email });
  if (!user || password !== env.DEMO_PASSWORD)
    return res.status(401).json({ message: 'Wrong email or password' });
  const token = jwt.sign({ sub: user.id }, env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});
export default router;
