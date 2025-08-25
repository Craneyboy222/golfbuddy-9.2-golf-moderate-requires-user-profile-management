import { Pool } from 'pg';

const pool = new Pool({
  max: 20, // Max number of connections
  idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection cannot be established
});

export const optimizeQueries = async (queryText: string, params: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(queryText, params);
    return res.rows;
  } finally {
    client.release();
  }
};

export const indexDatabase = async () => {
  // Example: Create indexes for frequently queried fields
  await optimizeQueries('CREATE INDEX IF NOT EXISTS idx_users_skill_level ON Users(skill_level);', []);
  await optimizeQueries('CREATE INDEX IF NOT EXISTS idx_users_location ON Users(location);', []);
};