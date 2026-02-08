import { User } from 'src/modules/users/entities/user.entity';
import { Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('students_groups')
export class StudentsGroup {
  @PrimaryGeneratedColumn()
  studentId: string;
}
