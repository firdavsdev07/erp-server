import { PartialType } from '@nestjs/swagger';
import { CreateStudentGroupDto } from './create-students_group.dto';

export class UpdateStudentsGroupDto extends PartialType(CreateStudentGroupDto) {}
