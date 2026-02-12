import { Exclude } from 'class-transformer';
import { Gender } from 'src/common/enums/gender.enum';
import { Roles } from 'src/common/enums/roles.enum';
import { Group } from 'src/modules/groups/entities/group.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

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

  @Column({ unique: true })
  login: string;

  @Exclude()
  @Column()
  password: string;

  @Column({ type: 'date' })
  birthDate: Date;

  @Column({ type: 'enum', enum: Gender })
  gender: Gender;

  @OneToMany(() => Group, (group) => group.user, { lazy: true })
  group: Group[];
}
