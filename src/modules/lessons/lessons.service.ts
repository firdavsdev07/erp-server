import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from './entities/lesson.entity';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson)
    private repo: Repository<Lesson>,
  ) { }

  async create(dto: CreateLessonDto) {
    const entity = this.repo.create({
      group: { id: dto.groupId },
      title: dto.title,
      startDate: dto.startDate,
    });
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: { group: true } });
  }

  async findOne(id: string) {
    const lesson = await this.repo.findOne({
      where: { id },
      relations: { group: true },
    });
    if (!lesson) throw new NotFoundException('Lesson not found');
    return lesson;
  }

  async update(id: string, dto: UpdateLessonDto) {
    const lesson = await this.repo.preload({ id, ...dto });
    if (!lesson) throw new NotFoundException('Lesson not found');
    return this.repo.save(lesson);
  }

  async remove(id: string) {
    return this.repo.delete(id);
  }
}
