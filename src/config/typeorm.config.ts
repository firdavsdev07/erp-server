import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { FileEntity } from 'src/modules/files/entities/file.entity';
import { Group } from 'src/modules/groups/entities/group.entity';
import { Lesson } from 'src/modules/lessons/entities/lesson.entity';
import { StudentsGroup } from 'src/modules/students_groups/entities/students_group.entity';
import { Submission } from 'src/modules/submissions/entities/submission.entity';
import { TaskCategory } from 'src/modules/task-categories/entities/task-category.entity';
import { TaskTemplate } from 'src/modules/task-templates/entities/task-template.entity';
import { Task } from 'src/modules/tasks/entities/task.entity';
import { User } from 'src/modules/users/entities/user.entity';

export const typeormConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  entities: [
    User,
    Group,
    StudentsGroup,
    Lesson,
    Task,
    TaskCategory,
    TaskTemplate,
    Submission,
    FileEntity,
  ],
};
