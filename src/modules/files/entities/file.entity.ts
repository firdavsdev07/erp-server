import { Lesson } from 'src/modules/lessons/entities/lesson.entity';
import { Submission } from 'src/modules/submissions/entities/submission.entity';
import { User } from 'src/modules/users/entities/user.entity';
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    RelationId,
} from 'typeorm';

@Entity('files')
export class FileEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'studentId' })
    student: User;

    @RelationId((f: FileEntity) => f.student)
    studentId: string;

    @ManyToOne(() => Lesson, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'lessonId' })
    lesson: Lesson;

    @RelationId((f: FileEntity) => f.lesson)
    lessonId: string;

    @ManyToOne(() => Submission, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'submissionId' })
    submission: Submission;

    @RelationId((f: FileEntity) => f.submission)
    submissionId: string;

    @Column({ type: 'varchar', length: 128 })
    path: string;

    @Column({ type: 'int' })
    size: number;
}
