/* Migration configuration */

import { Client } from 'pg';
import path from 'path';
import { migrate } from 'node-pg-migrate';

const runMigrations = async () => {
  const client = new Client({ connectionString: process.env.DB_CONNECTION_STRING });
  await client.connect();

  try {
    await migrate({
      databaseUrl: process.env.DB_CONNECTION_STRING,
      migrationsTable: 'pgmigrations',
      dir: path.join(__dirname, '../migrations'),
      direction: 'up',
      count: Infinity,
      log: console.log
    });
  } finally {
    await client.end();
  }
};

export default runMigrations;