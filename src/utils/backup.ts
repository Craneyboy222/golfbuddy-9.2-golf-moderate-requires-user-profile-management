import { exec } from 'child_process';
import { logger } from './logger';

export const backupDatabase = () => {
  const dbName = process.env.DB_NAME;
  const backupPath = `./backups/${dbName}_${Date.now()}.sql`;
  const command = `pg_dump ${dbName} > ${backupPath}`;

  exec(command, (err, stdout, stderr) => {
    if (err) {
      logger.error('Database backup failed', { err, stderr });
      return;
    }
    logger.info('Database backup successful', { stdout });
  });
};