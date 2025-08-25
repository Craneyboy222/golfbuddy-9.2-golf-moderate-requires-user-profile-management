/* Seeding configuration */

import pool from './database';

const seedDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Add seeding logic here
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

export default seedDatabase;