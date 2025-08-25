import { query } from './database';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS Users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100) UNIQUE,
      password VARCHAR(255),
      skill_level INTEGER,
      location VARCHAR(255),
      profile_visibility BOOLEAN DEFAULT TRUE
    );`);

    await query(`CREATE TABLE IF NOT EXISTS Matches (
      id SERIAL PRIMARY KEY,
      user1_id INTEGER REFERENCES Users(id),
      user2_id INTEGER REFERENCES Users(id),
      match_date TIMESTAMP,
      status VARCHAR(50)
    );`);

    await query(`CREATE TABLE IF NOT EXISTS Events (
      id SERIAL PRIMARY KEY,
      organizer_id INTEGER REFERENCES Users(id),
      event_name VARCHAR(255),
      event_date TIMESTAMP,
      location VARCHAR(255),
      description TEXT
    );`);

    await query(`CREATE TABLE IF NOT EXISTS ForumPosts (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES Users(id),
      post_content TEXT,
      post_date TIMESTAMP DEFAULT NOW()
    );`);

    await query(`CREATE TABLE IF NOT EXISTS CalendarIntegrations (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES Users(id),
      calendar_type VARCHAR(50),
      integration_token VARCHAR(255)
    );`);

  } catch (err) {
    console.error('Migration error:', err);
  }
};