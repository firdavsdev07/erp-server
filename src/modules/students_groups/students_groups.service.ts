import { Injectable } from '@nestjs/common';
import { CreateStudentsGroupDto } from './dto/create-students_group.dto';
import { UpdateStudentsGroupDto } from './dto/update-students_group.dto';

@Injectable()
export class StudentsGroupsService {
  create(createStudentsGroupDto: CreateStudentsGroupDto) {
    return 'This action adds a new studentsGroup';
  }

  findAll() {
    return `This action returns all studentsGroups`;
  }

  findOne(id: number) {
    return `This action returns a #${id} studentsGroup`;
  }

  update(id: number, updateStudentsGroupDto: UpdateStudentsGroupDto) {
    return `This action updates a #${id} studentsGroup`;
  }

  remove(id: number) {
    return `This action removes a #${id} studentsGroup`;
  }
}
