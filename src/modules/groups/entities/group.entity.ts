import { GroupStatus } from 'src/common/enums/groupStatus.enum';
import { User } from 'src/modules/users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
} from 'typeorm';

@Entity('groups')
export class Group {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.groups, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'teacherId' })
  teacher: User;

  @RelationId((group: Group) => group.teacher)
  teacherId: string;

  @Column({ type: 'varchar', length: 128 })
  title: string;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'enum', enum: GroupStatus })
  status: GroupStatus;
}
