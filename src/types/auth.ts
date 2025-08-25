/* Authentication types */

/**
 * Request payload for user registration.
 */
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  skillLevel: SkillLevel;
  location: string;
}

/**
 * Request payload for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Authentication token response.
 */
export interface AuthToken {
  token: string;
  expiresIn: number;
}
