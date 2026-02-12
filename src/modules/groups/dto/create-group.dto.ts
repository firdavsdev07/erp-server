import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsString, IsDateString, IsEnum } from 'class-validator';
import { GroupStatus } from 'src/common/enums/groupStatus.enum';

export class CreateGroupDto {
  @ApiProperty({ example: 'Bootcamp' })
  @IsString()
  title: string;

  @ApiProperty({ example: '2026-03-01' })
  @IsDateString()
  startDate: Date;

  @ApiProperty({ enum: GroupStatus })
  @IsEnum(GroupStatus)
  groupStatus: GroupStatus;

  @ApiProperty({ example: 'uuid-of-teacher' })
  @IsUUID()
  teacherId: string;
}
