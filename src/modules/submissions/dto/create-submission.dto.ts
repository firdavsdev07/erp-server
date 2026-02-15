import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsString, IsOptional, IsInt, IsEnum } from 'class-validator';
import { SubmissionStatus } from 'src/common/enums/submissionStatus.enum';

export class CreateSubmissionDto {
    @ApiProperty({ example: 'uuid-of-student' })
    @IsUUID()
    studentId: string;

    @ApiProperty({ example: 'uuid-of-task' })
    @IsUUID()
    taskId: string;

    @ApiPropertyOptional({ example: 'My solution...' })
    @IsOptional()
    @IsString()
    content?: string;
}
