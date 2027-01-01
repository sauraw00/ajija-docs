import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
export function requireAuth(req, res, next) {
  try {
    req.userId = jwt.verify(req.headers.authorization?.split(' ')[1], env.JWT_SECRET).sub;
    next();
  } catch {
    res.status(401).json({ message: 'Please sign in again' });
  }
}
