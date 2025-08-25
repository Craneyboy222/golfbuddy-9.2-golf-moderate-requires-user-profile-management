import { db } from '../src/database';
import { User, Match, Event, ForumPost, CalendarIntegration } from '../src/models';

describe('Database Unit Tests', () => {
  test('User profile creation', async () => {
    const user = new User({ name: 'John Doe', email: 'john@example.com', password: 'securepassword', skill_level: 'intermediate', location: 'New York', profile_visibility: true });
    await user.save();
    const foundUser = await User.findOne({ where: { email: 'john@example.com' } });
    expect(foundUser).not.toBeNull();
    expect(foundUser.name).toBe('John Doe');
  });

  test('Match creation', async () => {
    const match = new Match({ user1_id: 1, user2_id: 2, match_date: new Date(), status: 'pending' });
    await match.save();
    const foundMatch = await Match.findOne({ where: { user1_id: 1, user2_id: 2 } });
    expect(foundMatch).not.toBeNull();
    expect(foundMatch.status).toBe('pending');
  });

  // Additional unit tests for Events, ForumPosts, CalendarIntegrations
});