import db from './DatabaseService';

class MigrationService {
  async migrate(): Promise<void> {
    try {
      await db.query('CREATE TABLE IF NOT EXISTS Users (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(100) UNIQUE, password VARCHAR(100), skill_level INT, location VARCHAR(100), profile_visibility BOOLEAN DEFAULT TRUE)');
      await db.query('CREATE TABLE IF NOT EXISTS Matches (id SERIAL PRIMARY KEY, user1_id INT, user2_id INT, match_date TIMESTAMP, status VARCHAR(50))');
      await db.query('CREATE TABLE IF NOT EXISTS Events (id SERIAL PRIMARY KEY, organizer_id INT, event_name VARCHAR(100), event_date TIMESTAMP, location VARCHAR(100), description TEXT)');
      await db.query('CREATE TABLE IF NOT EXISTS ForumPosts (id SERIAL PRIMARY KEY, user_id INT, post_content TEXT, post_date TIMESTAMP)');
      await db.query('CREATE TABLE IF NOT EXISTS CalendarIntegrations (id SERIAL PRIMARY KEY, user_id INT, calendar_type VARCHAR(50), integration_token VARCHAR(255))');
    } catch (error) {
      console.error('Migration error:', error);
      throw new Error('Migration failed');
    }
  }
}

export default new MigrationService();