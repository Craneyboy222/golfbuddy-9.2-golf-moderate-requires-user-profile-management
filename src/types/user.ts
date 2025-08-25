/* User types */

/**
 * Represents a user in the application.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  skillLevel: SkillLevel;
  location: string;
  profileVisibility: ProfileVisibility;
}

/**
 * Skill levels for users.
 */
export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

/**
 * Profile visibility settings.
 */
export type ProfileVisibility = 'public' | 'private' | 'friends-only';
