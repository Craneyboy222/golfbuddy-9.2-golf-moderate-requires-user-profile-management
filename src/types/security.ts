export type Role = 'user' | 'admin';

export interface AuditEvent {
  userId: string;
  action: string;
  timestamp: Date;
}