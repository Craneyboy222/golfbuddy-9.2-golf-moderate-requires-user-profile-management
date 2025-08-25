import { User, Match, Event, ForumPost, CalendarIntegration } from './database';

export interface IUserRepository {
  createUser(user: User): Promise<User>;
  getUserById(id: number): Promise<User | null>;
  updateUser(user: User): Promise<void>;
}

export interface IMatchRepository {
  createMatch(match: Match): Promise<Match>;
  getMatchesForUser(userId: number): Promise<Match[]>;
}

export interface IEventRepository {
  createEvent(event: Event): Promise<Event>;
  getEvents(): Promise<Event[]>;
}

export interface IForumPostRepository {
  createPost(post: ForumPost): Promise<ForumPost>;
  getPosts(): Promise<ForumPost[]>;
}

export interface ICalendarIntegrationRepository {
  createIntegration(integration: CalendarIntegration): Promise<CalendarIntegration>;
  getIntegrationByUserId(userId: number): Promise<CalendarIntegration | null>;
}