import { Group } from 'src/modules/groups/entities/group.entity';
import {
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    RelationId,
} from 'typeorm';

@Entity('lessons')
export class Lesson {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => Group, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'groupId' })
    group: Group;

    @RelationId((lesson: Lesson) => lesson.group)
    groupId: string;

    @Column({ type: 'varchar', length: 128 })
    title: string;

    @Column({ type: 'timestamp' })
    startDate: Date;
}
