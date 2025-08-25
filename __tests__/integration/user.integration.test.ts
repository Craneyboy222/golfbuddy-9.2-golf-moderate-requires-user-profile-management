import request from 'supertest';
import app from '../src/app';

describe('User Integration', () => {
  test('update user profile', async () => {
    const response = await request(app)
      .put('/api/user/1')
      .send({ name: 'Updated Name' });
    expect(response.status).toBe(200);
  });
});