import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  // production-ready for review-specific methods
}