import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { db } from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const authRouter = Router();

authRouter.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body.user;
    const user = await db('users').where({ email }).first();
    if (!user || !await bcrypt.compare(password, user.password_hash)) {
      throw new AppError(401, 'Invalid email or password');
    }
    const token = jwt.sign({ id: user.id }, config.jwtSecret, { expiresIn: config.jwtExpiry });
    res.json({ user: { email: user.email, username: user.username, bio: user.bio, image: user.image, token } });
  } catch (e) { next(e); }
});

authRouter.post('/', async (req, res, next) => {
  try {
    const { username, email, password } = req.body.user;
    const existing = await db('users').where({ email }).orWhere({ username }).first();
    if (existing) throw new AppError(422, 'Email or username already taken');
    const password_hash = await bcrypt.hash(password, 10);
    const [user] = await db('users').insert({ username, email, password_hash }).returning('*');
    const token = jwt.sign({ id: user.id }, config.jwtSecret, { expiresIn: config.jwtExpiry });
    res.status(201).json({ user: { email: user.email, username: user.username, bio: user.bio, image: user.image, token } });
  } catch (e) { next(e); }
});

// Rate limiting
