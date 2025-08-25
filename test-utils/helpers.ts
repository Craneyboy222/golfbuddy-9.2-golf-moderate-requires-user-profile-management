export const createTestUser = async (overrides = {}) => {
  const user = { name: 'Test User', email: 'test@example.com', password: 'password', skill_level: 'advanced', location: 'Test City', ...overrides };
  // Logic to save user to database
  return user;
};