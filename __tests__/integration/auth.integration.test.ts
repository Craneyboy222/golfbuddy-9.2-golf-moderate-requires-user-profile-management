import request from 'supertest';
import app from '../src/app';

describe('Auth Integration', () => {
  test('register and login flow', async () => {
    const registerResponse = await request(app)
      .post('/api/register')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(registerResponse.status).toBe(201);

    const loginResponse = await request(app)
      .post('/api/login')
      .send({ email: 'test@example.com', password: 'password123' });
    expect(loginResponse.status).toBe(200);
  });
});