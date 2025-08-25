import { Pool } from 'pg';
import { ValidationError } from '../lib/validation';

class DatabaseService {
  pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    });
  }

  async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      console.error('Database query error:', err);
      throw new ValidationError('Database operation failed');
    } finally {
      client.release();
    }
  }
}

export default new DatabaseService();