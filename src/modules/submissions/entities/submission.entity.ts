import { SubmissionStatus } from 'src/common/enums/submissionStatus.enum';
import { Task } from 'src/modules/tasks/entities/task.entity';
import { User } from 'src/modules/users/entities/user.entity';
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    RelationId,
} from 'typeorm';

@Entity('submissions')
export class Submission {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'studentId' })
    student: User;

    @RelationId((s: Submission) => s.student)
    studentId: string;

    @ManyToOne(() => Task, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'taskId' })
    task: Task;

    @RelationId((s: Submission) => s.task)
    taskId: string;

    @Column({ type: 'text', nullable: true })
    content?: string;

    @Column({ type: 'int', nullable: true })
    mark?: number;

    @Column({ type: 'text', nullable: true })
    feedback?: string;

    @Column({ type: 'enum', enum: SubmissionStatus, default: SubmissionStatus.PENDING })
    status: SubmissionStatus;
}
