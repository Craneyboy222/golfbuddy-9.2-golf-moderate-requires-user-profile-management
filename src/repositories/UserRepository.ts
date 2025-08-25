import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createUser(user: User): Promise<User> {
    const query = 'INSERT INTO Users (name, email, password, skill_level, location, profile_visibility) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
    const values = [user.name, user.email, user.password, user.skillLevel, user.location, user.profileVisibility];
    try {
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  async findUserById(id: string): Promise<User | null> {
    const query = 'SELECT * FROM Users WHERE id = $1';
    try {
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Error finding user by ID: ${error.message}`);
    }
  }

  async updateUser(user: User): Promise<User> {
    const query = 'UPDATE Users SET name = $1, email = $2, skill_level = $3, location = $4, profile_visibility = $5 WHERE id = $6 RETURNING *';
    const values = [user.name, user.email, user.skillLevel, user.location, user.profileVisibility, user.id];
    try {
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  }
}