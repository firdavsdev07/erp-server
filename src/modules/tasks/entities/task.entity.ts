import { Lesson } from 'src/modules/lessons/entities/lesson.entity';
import { TaskTemplate } from 'src/modules/task-templates/entities/task-template.entity';
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    RelationId,
} from 'typeorm';

@Entity('tasks')
export class Task {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => Lesson, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'lessonId' })
    lesson: Lesson;

    @RelationId((task: Task) => task.lesson)
    lessonId: string;

    @ManyToOne(() => TaskTemplate, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'templateId' })
    template: TaskTemplate;

    @RelationId((task: Task) => task.template)
    templateId: string;

    @Column({ type: 'int', nullable: true })
    order?: number;
}
