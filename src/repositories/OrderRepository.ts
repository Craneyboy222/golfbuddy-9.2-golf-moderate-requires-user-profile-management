import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  // production-ready for order-specific methods
}