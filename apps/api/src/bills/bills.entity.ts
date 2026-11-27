import { Entity, Index, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
@Index(['userId', 'dueDate', 'status'])
export class Bill {
    @PrimaryGeneratedColumn('uuid') id: string;
    @Column() userId: string;
    @Column() payee: string;
    @Column({ type: 'int' }) amountCents: number;
    @Column({ length: 3, default: 'USD' }) currency: string;
    @Column({ type: 'date' }) dueDate: string;
    @Column({ type: 'enum', enum: ['pending', 'paid', 'overdue', 'skipped'], default: 'pending' })
    status: string;
    @Column({ type: 'boolean', default: false }) autopay: boolean;
    @Column({ type: 'varchar', nullable: true }) rrule: string | null;
    @Column({ type: 'timestamptz', nullable: true }) paidAt: Date | null;
}