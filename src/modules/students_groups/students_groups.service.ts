import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentGroupDto } from './dto/create-students_group.dto';
import { StudentsGroup } from './entities/students_group.entity';

@Injectable()
export class StudentsGroupsService {
  constructor(
    @InjectRepository(StudentsGroup)
    private repo: Repository<StudentsGroup>,
  ) {}

  async create(dto: CreateStudentGroupDto) {
    const entity = this.repo.create({
      student: { id: dto.studentId },
      group: { id: dto.groupId },
      joinedDate: dto.joinedDate,
    });

    return this.repo.save(entity);
  }

  // Barcha yozuvlar
  findAll() {
    return this.repo.find({
      relations: { student: true, group: true },
    });
  }

  // Bitta yozuv
  async findOne(id: string) {
    const record = await this.repo.findOne({
      where: { id },
      relations: { student: true, group: true },
    });

    if (!record) throw new NotFoundException('Record not found');

    return record;
  }

  async deactivate(id: string) {
    const record = await this.repo.findOneBy({ id });
    if (!record) throw new NotFoundException('Record not found');

    record.isActive = false;
    return this.repo.save(record);
  }
}
