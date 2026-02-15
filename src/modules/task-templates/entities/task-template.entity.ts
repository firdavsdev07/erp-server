import { TaskCategory } from 'src/modules/task-categories/entities/task-category.entity';
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    RelationId,
} from 'typeorm';

@Entity('task_templates')
export class TaskTemplate {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => TaskCategory, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'categoryId' })
    category: TaskCategory;

    @RelationId((tt: TaskTemplate) => tt.category)
    categoryId: string;

    @Column({ type: 'varchar', length: 128 })
    title: string;

    @Column({ type: 'varchar', length: 1024, nullable: true })
    description?: string;

    @Column({ type: 'text' })
    content: string;
}
