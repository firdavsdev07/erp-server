import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileEntity } from './entities/file.entity';
import { CreateFileDto } from './dto/create-file.dto';

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(FileEntity)
    private repo: Repository<FileEntity>,
  ) { }

  async create(dto: CreateFileDto) {
    const entity = this.repo.create({
      student: { id: dto.studentId },
      lesson: { id: dto.lessonId },
      submission: { id: dto.submissionId },
      path: dto.path,
      size: dto.size,
    });
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({
      relations: { student: true, lesson: true, submission: true },
    });
  }

  async findOne(id: string) {
    const file = await this.repo.findOne({
      where: { id },
      relations: { student: true, lesson: true, submission: true },
    });
    if (!file) throw new NotFoundException('File not found');
    return file;
  }

  async remove(id: string) {
    return this.repo.delete(id);
  }
}
