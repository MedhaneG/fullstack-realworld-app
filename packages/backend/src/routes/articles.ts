import { Router } from 'express';
import { requireAuth, optionalAuth, AuthRequest } from '../middleware/auth';
import { db } from '../config/database';
import { AppError } from '../middleware/errorHandler';
import slugifyLib from 'slugify';

export const articleRouter = Router();

articleRouter.get('/', optionalAuth, async (req: AuthRequest, res, next) => {
  try {
    const { tag, author, favorited, limit = 20, offset = 0 } = req.query;
    let query = db('articles').join('users', 'articles.author_id', 'users.id').select('articles.*', 'users.username', 'users.bio', 'users.image');
    if (tag) query = query.whereRaw('? = ANY(tag_list)', [tag]);
    if (author) query = query.where('users.username', author);
    const articles = await query.orderBy('articles.created_at', 'desc').limit(Number(limit)).offset(Number(offset));
    const count = await db('articles').count('* as count').first();
    res.json({ articles: articles.map(formatArticle), articlesCount: Number(count?.count || 0) });
  } catch (e) { next(e); }
});

articleRouter.post('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const { title, description, body, tagList = [] } = req.body.article;
    const slug = slugifyLib(title, { lower: true }) + '-' + Date.now().toString(36);
    const [article] = await db('articles').insert({
      slug, title, description, body, tag_list: tagList, author_id: req.userId,
    }).returning('*');
    const author = await db('users').where({ id: req.userId }).first();
    res.status(201).json({ article: { ...formatArticle({ ...article, ...author }), favorited: false, favoritesCount: 0 } });
  } catch (e) { next(e); }
});

articleRouter.get('/:slug', optionalAuth, async (req: AuthRequest, res, next) => {
  try {
    const article = await db('articles').join('users', 'articles.author_id', 'users.id')
      .select('articles.*', 'users.username', 'users.bio', 'users.image')
      .where('articles.slug', req.params.slug).first();
    if (!article) throw new AppError(404, 'Article not found');
    res.json({ article: formatArticle(article) });
  } catch (e) { next(e); }
});

articleRouter.delete('/:slug', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const article = await db('articles').where({ slug: req.params.slug }).first();
    if (!article) throw new AppError(404, 'Article not found');
    if (article.author_id !== req.userId) throw new AppError(403, 'Forbidden');
    await db('articles').where({ slug: req.params.slug }).delete();
    res.sendStatus(204);
  } catch (e) { next(e); }
});

function formatArticle(row: any) {
  return {
    slug: row.slug, title: row.title, description: row.description, body: row.body,
    tagList: row.tag_list || [], createdAt: row.created_at, updatedAt: row.updated_at,
    author: { username: row.username, bio: row.bio, image: row.image, following: false },
    favorited: false, favoritesCount: 0,
  };
}


// Sanitization
