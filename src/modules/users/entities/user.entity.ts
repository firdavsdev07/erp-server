import { Exclude } from 'class-transformer';
import { Gender } from 'src/common/enums/gender.enum';
import { Roles } from 'src/common/enums/roles.enum';
import { Group } from 'src/modules/groups/entities/group.entity';
import { StudentsGroup } from 'src/modules/students_groups/entities/students_group.entity';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: Roles })
  role: Roles;

  @Column({ length: 32 })
  firstName: string;

  @Column({ length: 32 })
  lastName: string;

  @Column({ length: 32, nullable: true })
  middleName?: string;

  @Column({ length: 128, nullable: true })
  profileImage?: string;

  @Column({ unique: true })
  login: string;

  @Exclude()
  @Column({ length: 128 })
  password: string;

  @Column({ type: 'date' })
  birthDate: Date;

  @Column({ type: 'enum', enum: Gender })
  gender: Gender;

  @OneToMany(() => Group, (group) => group.teacher)
  groups: Group[];

  @OneToMany(() => StudentsGroup, (sg) => sg.student)
  studentGroups: StudentsGroup[];
}
