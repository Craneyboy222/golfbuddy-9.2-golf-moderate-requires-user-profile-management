import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  let userId;

  test('Register a new user', async () => {
    const response = await request(app)
      .post('/api/register')
      .send({ name: 'Jane Doe', email: 'jane@example.com', password: 'securepassword', skill_level: 'beginner', location: 'San Francisco' });
    expect(response.status).toBe(201);
    userId = response.body.id;
  });

  test('User profile retrieval', async () => {
    const response = await request(app)
      .get(`/api/user/${userId}`);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Jane Doe');
  });

  // Additional integration tests for Matches, Events, Forums, Calendar Integrations
});