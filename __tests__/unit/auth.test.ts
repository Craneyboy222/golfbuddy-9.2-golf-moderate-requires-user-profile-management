import { register, login } from '../src/auth';

describe('Authentication', () => {
  test('registers a user successfully', async () => {
    const response = await register('test@example.com', 'password123');
    expect(response).toHaveProperty('id');
  });

  test('fails login with incorrect credentials', async () => {
    const response = await login('test@example.com', 'wrongpassword');
    expect(response).toBeNull();
  });
});