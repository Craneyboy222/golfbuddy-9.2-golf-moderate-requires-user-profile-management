import { Pool } from 'pg';

export class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async executeQuery(query: string, values: any[] = []): Promise<any> {
    try {
      const result = await this.pool.query(query, values);
      return result.rows;
    } catch (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }
  }
}
