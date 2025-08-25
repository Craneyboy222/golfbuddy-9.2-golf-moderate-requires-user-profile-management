/* Database types */

/**
 * Database user record.
 */
export interface DbUser {
  id: number;
  name: string;
  email: string;
  password: string;
  skill_level: string;
  location: string;
  profile_visibility: string;
}

/**
 * Database match record.
 */
export interface DbMatch {
  id: number;
  user1_id: number;
  user2_id: number;
  match_date: string;
  status: string;
}

/**
 * Database event record.
 */
export interface DbEvent {
  id: number;
  organizer_id: number;
  event_name: string;
  event_date: string;
  location: string;
  description: string;
}

/**
 * Database forum post record.
 */
export interface DbForumPost {
  id: number;
  user_id: number;
  post_content: string;
  post_date: string;
}

/**
 * Database calendar integration record.
 */
export interface DbCalendarIntegration {
  id: number;
  user_id: number;
  calendar_type: string;
  integration_token: string;
}
