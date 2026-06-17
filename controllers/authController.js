import crypto from 'crypto';
import User from '../models/User.js';
import Session from '../models/Session.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}

export function generateSalt() {
  return crypto.randomBytes(16).toString('hex');
}

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const hashed = hashPassword(password, user.salt);
  if (hashed !== user.password) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  // Generate secure session ID
  const sessionId = crypto.randomBytes(32).toString('hex');

  // Store session in database
  await Session.create({
    sessionId,
    userId: user._id,
    email: user.email
  });

  res.json({
    sessionId,
    user: {
      id: String(user._id),
      email: user.email
    }
  });
});

export const logout = asyncHandler(async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const sessionId = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (sessionId) {
    await Session.deleteOne({ sessionId });
  }

  res.status(204).end();
});

export const me = asyncHandler(async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const sessionId = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (!sessionId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const session = await Session.findOne({ sessionId }).populate('userId');
  if (!session || !session.userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  res.json({
    id: String(session.userId._id),
    email: session.userId.email
  });
});
