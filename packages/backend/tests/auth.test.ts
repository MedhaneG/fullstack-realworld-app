import request from 'supertest';
import { app } from '../src/index';

describe('Auth', () => {
  it('POST /api/users - register', async () => {
    const res = await request(app).post('/api/users').send({ user: { username: 'test', email: 'test@test.com', password: 'Test1234' } });
    expect(res.status).toBe(201);
    expect(res.body.user.token).toBeDefined();
  });

  it('POST /api/users/login - login', async () => {
    const res = await request(app).post('/api/users/login').send({ user: { email: 'test@test.com', password: 'Test1234' } });
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('test@test.com');
  });

  it('POST /api/users/login - wrong password', async () => {
    const res = await request(app).post('/api/users/login').send({ user: { email: 'test@test.com', password: 'wrong' } });
    expect(res.status).toBe(401);
  });
});

