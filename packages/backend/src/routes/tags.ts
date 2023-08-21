import { Router } from 'express';
import { db } from '../config/database';

export const tagRouter = Router();

tagRouter.get('/', async (req, res, next) => {
  try {
    const result = await db('articles').select(db.raw('unnest(tag_list) as tag')).groupBy('tag').orderByRaw('count(*) DESC').limit(20);
    res.json({ tags: result.map((r: any) => r.tag) });
  } catch (e) { next(e); }
});
