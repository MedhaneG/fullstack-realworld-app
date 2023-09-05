import { Router } from 'express';
import { requireAuth, optionalAuth, AuthRequest } from '../middleware/auth';
import { db } from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const commentRouter = Router({ mergeParams: true });

commentRouter.get('/', optionalAuth, async (req, res, next) => {
  try {
    const article = await db('articles').where({ slug: req.params.slug }).first();
    if (!article) throw new AppError(404, 'Article not found');
    const comments = await db('comments').join('users', 'comments.author_id', 'users.id')
      .where('comments.article_id', article.id)
      .select('comments.*', 'users.username', 'users.bio', 'users.image')
      .orderBy('comments.created_at', 'desc');
    res.json({ comments: comments.map(c => ({ id: c.id, body: c.body, createdAt: c.created_at, author: { username: c.username, bio: c.bio, image: c.image, following: false } })) });
  } catch (e) { next(e); }
});

commentRouter.post('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const article = await db('articles').where({ slug: req.params.slug }).first();
    if (!article) throw new AppError(404, 'Article not found');
    const [comment] = await db('comments').insert({ body: req.body.comment.body, article_id: article.id, author_id: req.userId }).returning('*');
    const author = await db('users').where({ id: req.userId }).first();
    res.status(201).json({ comment: { id: comment.id, body: comment.body, createdAt: comment.created_at, author: { username: author.username, bio: author.bio, image: author.image, following: false } } });
  } catch (e) { next(e); }
});

commentRouter.delete('/:id', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const comment = await db('comments').where({ id: req.params.id }).first();
    if (!comment) throw new AppError(404, 'Comment not found');
    if (comment.author_id !== req.userId) throw new AppError(403, 'Forbidden');
    await db('comments').where({ id: req.params.id }).delete();
    res.sendStatus(204);
  } catch (e) { next(e); }
});

