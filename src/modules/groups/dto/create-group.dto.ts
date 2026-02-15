import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsString, IsDateString, IsEnum, MaxLength } from 'class-validator';
import { GroupStatus } from 'src/common/enums/groupStatus.enum';

export class CreateGroupDto {
  @ApiProperty({ example: 'uuid-of-teacher' })
  @IsUUID()
  teacherId: string;

  @ApiProperty({ example: 'Bootcamp' })
  @IsString()
  @MaxLength(128)
  title: string;

  @ApiProperty({ example: '2026-03-01' })
  @IsDateString()
  startDate: Date;

  @ApiProperty({ enum: GroupStatus })
  @IsEnum(GroupStatus)
  status: GroupStatus;
}
