import { Module } from '@nestjs/common';
import { StudentsGroupsService } from './students_groups.service';
import { StudentsGroupsController } from './students_groups.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsGroup } from './entities/students_group.entity';

@Module({
  imports:[TypeOrmModule.forFeature([StudentsGroup])],
  controllers: [StudentsGroupsController],
  providers: [StudentsGroupsService],
})
export class StudentsGroupsModule {}
