import request from 'supertest';
import app from '../src/app';

describe('API Endpoints', () => {
  test('POST /api/register creates a new user', async () => {
    const response = await request(app)
      .post('/api/register')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(response.status).toBe(201);
  });

  test('GET /api/user/:id returns user data', async () => {
    const response = await request(app).get('/api/user/1');
    expect(response.status).toBe(200);
  });
});