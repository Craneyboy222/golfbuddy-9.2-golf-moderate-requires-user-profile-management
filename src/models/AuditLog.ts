import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  action: string;

  @Column()
  entity: string;

  @Column()
  entityId: number;

  @Column('timestamp')
  timestamp: Date;

  @Column()
  performedBy: string;
}