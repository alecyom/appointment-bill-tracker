import { Entity, Index, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
@Index(['userId', 'startsAt'])
export class Appointment {
    @PrimaryGeneratedColumn('uuid') id: string;
    @Column() userId: string;
    @Column() title: string;
    @Column({ type: 'timestamptz' }) startsAt: Date;
    @Column({ type: 'timestamptz', nullable: true }) endsAt: Date | null;
    @Column({ type: 'varchar', nullable: true }) location: string | null;
    @Column({ type: 'int', default: 30 }) travelMinutes: number;
    @Column({ type: 'varchar', nullable: true }) rrule: string | null;
}