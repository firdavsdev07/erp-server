import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { FileEntity } from 'src/modules/files/entities/file.entity';
import { Group } from 'src/modules/groups/entities/group.entity';
import { Lesson } from 'src/modules/lessons/entities/lesson.entity';
import { StudentsGroup } from 'src/modules/students_groups/entities/students_group.entity';
import { Submission } from 'src/modules/submissions/entities/submission.entity';
import { TaskCategory } from 'src/modules/task-categories/entities/task-category.entity';
import { TaskTemplate } from 'src/modules/task-templates/entities/task-template.entity';
import { Task } from 'src/modules/tasks/entities/task.entity';
import { User } from 'src/modules/users/entities/user.entity';

export const typeormConfig: TypeOrmModuleAsyncOptions = {
  useFactory: (config: ConfigService) => ({
    type: 'postgres',
    host: config.get<string>('DB_HOST'),
    port: config.get<number>('DB_PORT'),
    username: config.get<string>('DB_USERNAME'),
    password: config.get<string>('DB_PASSWORD'),
    database: config.get<string>('DB_NAME'),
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
  }),
  inject: [ConfigService],
};
