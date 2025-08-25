import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  // production-ready for category-specific methods
}