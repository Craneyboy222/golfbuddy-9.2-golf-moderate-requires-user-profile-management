import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query(`INSERT INTO Users (name, email, password, skill_level, location) VALUES
      ('John Doe', 'john@example.com', 'hashedpassword', 5, 'New York'),
      ('Jane Smith', 'jane@example.com', 'hashedpassword', 3, 'Los Angeles');`);

    await query(`INSERT INTO Events (organizer_id, event_name, event_date, location, description) VALUES
      (1, 'Spring Golf Tournament', '2023-04-15', 'Pebble Beach', 'Join us for a day of fun and competition');`);

  } catch (err) {
    console.error('Seeding error:', err);
  }
};