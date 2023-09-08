import request from 'supertest';
import { app } from '../src/index';

describe('Articles', () => {
  it('GET /api/articles returns list', async () => {
    const res = await request(app).get('/api/articles');
    expect(res.status).toBe(200);
    expect(res.body.articles).toBeDefined();
    expect(res.body.articlesCount).toBeDefined();
  });

  it('GET /api/articles/:slug returns 404 for missing', async () => {
    const res = await request(app).get('/api/articles/nonexistent');
    expect(res.status).toBe(404);
  });
});
