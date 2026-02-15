import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private repo: Repository<Task>,
  ) { }

  async create(dto: CreateTaskDto) {
    const entity = this.repo.create({
      lesson: { id: dto.lessonId },
      template: { id: dto.templateId },
      order: dto.order,
    });
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: { lesson: true, template: true } });
  }

  async findOne(id: string) {
    const task = await this.repo.findOne({
      where: { id },
      relations: { lesson: true, template: true },
    });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(id: string, dto: UpdateTaskDto) {
    const task = await this.repo.preload({ id, ...dto });
    if (!task) throw new NotFoundException('Task not found');
    return this.repo.save(task);
  }

  async remove(id: string) {
    return this.repo.delete(id);
  }
}
