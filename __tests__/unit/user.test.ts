import { getUserProfile, updateUserProfile } from '../src/user';

describe('User Service', () => {
  test('fetches user profile by ID', async () => {
    const profile = await getUserProfile(1);
    expect(profile).toHaveProperty('name');
  });

  test('updates user profile', async () => {
    const updatedProfile = await updateUserProfile(1, { name: 'New Name' });
    expect(updatedProfile.name).toBe('New Name');
  });
});