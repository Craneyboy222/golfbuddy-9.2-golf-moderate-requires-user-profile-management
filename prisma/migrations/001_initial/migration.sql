/* Initial migration */

CREATE TABLE Users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  skill_level INT NOT NULL,
  location VARCHAR(255) NOT NULL,
  profile_visibility BOOLEAN DEFAULT TRUE NOT NULL
);

CREATE TABLE Matches (
  id SERIAL PRIMARY KEY,
  user1_id INT REFERENCES Users(id) ON DELETE CASCADE,
  user2_id INT REFERENCES Users(id) ON DELETE CASCADE,
  match_date TIMESTAMP NOT NULL,
  status VARCHAR(50) NOT NULL
);

CREATE TABLE Events (
  id SERIAL PRIMARY KEY,
  organizer_id INT REFERENCES Users(id) ON DELETE SET NULL,
  event_name VARCHAR(255) NOT NULL,
  event_date TIMESTAMP NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT
);

CREATE TABLE ForumPosts (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES Users(id) ON DELETE CASCADE,
  post_content TEXT NOT NULL,
  post_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE CalendarIntegrations (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES Users(id) ON DELETE CASCADE,
  calendar_type VARCHAR(50) NOT NULL,
  integration_token TEXT NOT NULL
);