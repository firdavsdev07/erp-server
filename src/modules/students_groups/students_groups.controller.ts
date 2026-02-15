import { Controller, Post, Body, Get, Param, Patch } from '@nestjs/common';
import { StudentsGroupsService } from './students_groups.service';
import { CreateStudentGroupDto } from './dto/create-students_group.dto';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('students-groups')
@ApiBearerAuth()
@Controller('students-groups')
export class StudentsGroupsController {
  constructor(private readonly service: StudentsGroupsService) { }

  @Post()
  create(@Body() dto: CreateStudentGroupDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id/deactivate')
  deactivate(@Param('id') id: string) {
    return this.service.deactivate(id);
  }
}
