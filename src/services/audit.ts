import { AuditEvent } from '../types/security';

export const logAuditEvent = (event: AuditEvent) => {
  // Log event to external service or database
  console.log(`[${new Date().toISOString()}] ${event.userId} - ${event.action}`);
};