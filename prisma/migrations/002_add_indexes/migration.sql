/* Indexes migration */

CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_matches_match_date ON Matches(match_date);
CREATE INDEX idx_events_event_date ON Events(event_date);
CREATE INDEX idx_forum_posts_post_date ON ForumPosts(post_date);