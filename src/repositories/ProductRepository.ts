import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  // production-ready for product-specific methods
}