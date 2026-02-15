import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskTemplate } from './entities/task-template.entity';
import { CreateTaskTemplateDto } from './dto/create-task-template.dto';
import { UpdateTaskTemplateDto } from './dto/update-task-template.dto';

@Injectable()
export class TaskTemplatesService {
  constructor(
    @InjectRepository(TaskTemplate)
    private repo: Repository<TaskTemplate>,
  ) { }

  async create(dto: CreateTaskTemplateDto) {
    const entity = this.repo.create({
      category: { id: dto.categoryId },
      title: dto.title,
      description: dto.description,
      content: dto.content,
    });
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: { category: true } });
  }

  async findOne(id: string) {
    const template = await this.repo.findOne({
      where: { id },
      relations: { category: true },
    });
    if (!template) throw new NotFoundException('Task template not found');
    return template;
  }

  async update(id: string, dto: UpdateTaskTemplateDto) {
    const template = await this.repo.preload({ id, ...dto });
    if (!template) throw new NotFoundException('Task template not found');
    return this.repo.save(template);
  }

  async remove(id: string) {
    return this.repo.delete(id);
  }
}
