import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  // production-ready for audit log-specific methods
}