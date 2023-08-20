import { Router } from 'express';
import { optionalAuth, requireAuth, AuthRequest } from '../middleware/auth';
import { db } from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const profileRouter = Router();

profileRouter.get('/:username', optionalAuth, async (req: AuthRequest, res, next) => {
  try {
    const user = await db('users').where({ username: req.params.username }).first();
    if (!user) throw new AppError(404, 'User not found');
    let following = false;
    if (req.userId) {
      const f = await db('follows').where({ follower_id: req.userId, following_id: user.id }).first();
      following = !!f;
    }
    res.json({ profile: { username: user.username, bio: user.bio, image: user.image, following } });
  } catch (e) { next(e); }
});

profileRouter.post('/:username/follow', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const user = await db('users').where({ username: req.params.username }).first();
    if (!user) throw new AppError(404, 'User not found');
    await db('follows').insert({ follower_id: req.userId, following_id: user.id }).onConflict().ignore();
    res.json({ profile: { username: user.username, bio: user.bio, image: user.image, following: true } });
  } catch (e) { next(e); }
});

profileRouter.delete('/:username/follow', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const user = await db('users').where({ username: req.params.username }).first();
    if (!user) throw new AppError(404, 'User not found');
    await db('follows').where({ follower_id: req.userId, following_id: user.id }).delete();
    res.json({ profile: { username: user.username, bio: user.bio, image: user.image, following: false } });
  } catch (e) { next(e); }
});
