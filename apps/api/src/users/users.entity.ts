import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid') id: string;
    @Column({ unique: true }) email: string;
    @Column() passwordHash: string;
    @Column({ default: 'UTC' }) timezone: string;
    @Column({ type: 'time', default: '22:00:00' }) quietHoursStart: string;
    @Column({ type: 'time', default: '07:00:00' }) quietHoursEnd: string;
    @Column({ type: 'jsonb', default: {} }) channelPrefs: Record<string, boolean>;
}