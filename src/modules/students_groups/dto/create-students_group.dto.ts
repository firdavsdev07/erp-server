import { IsUUID, IsDateString } from 'class-validator';

export class CreateStudentGroupDto {
  @IsUUID()
  studentId: string;

  @IsUUID()
  groupId: string;

  @IsDateString()
  joinedDate: string;
}
