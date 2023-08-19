import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { db } from '../config/database';

export const userRouter = Router();

userRouter.get('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const user = await db('users').where({ id: req.userId }).first();
    res.json({ user: { email: user.email, username: user.username, bio: user.bio, image: user.image } });
  } catch (e) { next(e); }
});

userRouter.put('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const updates: any = {};
    const { email, username, bio, image, password } = req.body.user;
    if (email) updates.email = email;
    if (username) updates.username = username;
    if (bio !== undefined) updates.bio = bio;
    if (image !== undefined) updates.image = image;
    if (password) updates.password_hash = await bcrypt.hash(password, 10);
    const [user] = await db('users').where({ id: req.userId }).update(updates).returning('*');
    res.json({ user: { email: user.email, username: user.username, bio: user.bio, image: user.image } });
  } catch (e) { next(e); }
});
