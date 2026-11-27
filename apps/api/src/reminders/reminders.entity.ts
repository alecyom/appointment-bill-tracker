import { Entity, Index, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
@Index(['status', 'fireAt'])
export class Reminder {
    @PrimaryGeneratedColumn('uuid') id: string;
    @Column() userId: string;
    @Column({ type: 'enum', enum: ['appointment', 'bill'] }) targetType: string;
    @Column() targetId: string;
    @Column({ type: 'timestamptz' }) fireAt: Date;
    @Column({ type: 'enum', enum: ['scheduled', 'sent', 'snoozed', 'cancelled'], default: 'scheduled' })
    status: string;
    @Column({ type: 'varchar' }) channel: 'email' | 'push' | 'sms';
    @Column({ type: 'int', default: 0 }) escalationLevel: number;
    @Column({ unique: true }) dedupeKey: string;
}