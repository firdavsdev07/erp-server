import { GroupStatus } from 'src/common/enums/groupStatus.enum';
import { User } from 'src/modules/users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('group')
export class Group {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.group, { lazy: true })
  @JoinColumn({ name: 'teacherID' })
  user: User;

  @Column({ type: 'varchar', length: 128 })
  title: string;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'enum', enum: GroupStatus })
  groupStatus: GroupStatus;
}
