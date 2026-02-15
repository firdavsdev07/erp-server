import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('task_categories')
export class TaskCategory {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 128, unique: true })
    title: string;
}
