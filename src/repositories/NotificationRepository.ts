import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  // production-ready for notification-specific methods
}