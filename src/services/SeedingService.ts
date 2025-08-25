import db from './DatabaseService';

class SeedingService {
  async seed(): Promise<void> {
    try {
      await db.query("INSERT INTO Users (name, email, password, skill_level, location) VALUES ('John Doe', 'john.doe@example.com', 'hashedpassword', 5, 'New York') ON CONFLICT DO NOTHING");
      await db.query("INSERT INTO Events (organizer_id, event_name, event_date, location, description) VALUES (1, 'Golf Tournament', '2023-11-01 10:00:00', 'Central Park', 'Annual golf tournament open for all skill levels') ON CONFLICT DO NOTHING");
    } catch (error) {
      console.error('Seeding error:', error);
      throw new Error('Seeding failed');
    }
  }
}

export default new SeedingService();