import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TaskTemplatesService } from './task-templates.service';
import { CreateTaskTemplateDto } from './dto/create-task-template.dto';
import { UpdateTaskTemplateDto } from './dto/update-task-template.dto';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('task-templates')
@ApiBearerAuth()
@Controller('task-templates')
export class TaskTemplatesController {
  constructor(private readonly service: TaskTemplatesService) { }

  @Post()
  create(@Body() dto: CreateTaskTemplateDto) {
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

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTaskTemplateDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
