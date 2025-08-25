/* TypeScript types */

export interface User {
  id: number;
  name: string;
  email: string;
  skill_level: string;
  location: string;
  profile_visibility: boolean;
}

export interface Match {
  id: number;
  user1_id: number;
  user2_id: number;
  match_date: Date;
  status: string;
}

export interface Event {
  id: number;
  organizer_id: number;
  event_name: string;
  event_date: Date;
  location: string;
  description: string;
}

export interface ForumPost {
  id: number;
  user_id: number;
  post_content: string;
  post_date: Date;
}

export interface CalendarIntegration {
  id: number;
  user_id: number;
  calendar_type: string;
  integration_token: string;
}