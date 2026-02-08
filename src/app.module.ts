import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeormConfig } from './config/typeorm.config';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { TaskTemplatesModule } from './modules/task-templates/task-templates.module';
import { TaskCategoriesModule } from './modules/task-categories/task-categories.module';
import { StudentsGroupsModule } from './modules/students_groups/students_groups.module';
import { FilesModule } from './modules/files/files.module';
import { SubmissionsModule } from './modules/submissions/submissions.module';
import { LessonsModule } from './modules/lessons/lessons.module';
import { GroupsModule } from './modules/groups/groups.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    TypeOrmModule.forRoot(typeormConfig),
    UsersModule,
    TasksModule,
    LessonsModule,
    GroupsModule,
    SubmissionsModule,
    FilesModule,
    StudentsGroupsModule,
    TaskCategoriesModule,
    TaskTemplatesModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
