/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Backup frequency
  time: '03:00', // Backup time in UTC
  retentionPeriod: 30, // Retention period in days
  storageLocation: 's3://enterprise-app-backups/', // Amazon S3 bucket location
  encryption: true, // Enable backup encryption
  notificationEmails: ['admin@enterpriseapp.com'], // Email notifications for backup status
};