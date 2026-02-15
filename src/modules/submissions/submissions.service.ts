import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission } from './entities/submission.entity';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { UpdateSubmissionDto } from './dto/update-submission.dto';

@Injectable()
export class SubmissionsService {
  constructor(
    @InjectRepository(Submission)
    private repo: Repository<Submission>,
  ) { }

  async create(dto: CreateSubmissionDto) {
    const entity = this.repo.create({
      student: { id: dto.studentId },
      task: { id: dto.taskId },
      content: dto.content,
    });
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ relations: { student: true, task: true } });
  }

  async findOne(id: string) {
    const submission = await this.repo.findOne({
      where: { id },
      relations: { student: true, task: true },
    });
    if (!submission) throw new NotFoundException('Submission not found');
    return submission;
  }

  async update(id: string, dto: UpdateSubmissionDto) {
    const submission = await this.repo.preload({ id, ...dto });
    if (!submission) throw new NotFoundException('Submission not found');
    return this.repo.save(submission);
  }

  async remove(id: string) {
    return this.repo.delete(id);
  }
}
