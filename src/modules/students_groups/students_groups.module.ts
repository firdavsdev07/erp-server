import { Module } from '@nestjs/common';
import { StudentsGroupsService } from './students_groups.service';
import { StudentsGroupsController } from './students_groups.controller';

@Module({
  controllers: [StudentsGroupsController],
  providers: [StudentsGroupsService],
})
export class StudentsGroupsModule {}
