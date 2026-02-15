import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsString, IsInt, MaxLength } from 'class-validator';

export class CreateFileDto {
    @ApiProperty({ example: 'uuid-of-student' })
    @IsUUID()
    studentId: string;

    @ApiProperty({ example: 'uuid-of-lesson' })
    @IsUUID()
    lessonId: string;

    @ApiProperty({ example: 'uuid-of-submission' })
    @IsUUID()
    submissionId: string;

    @ApiProperty({ example: '/uploads/homework.pdf' })
    @IsString()
    @MaxLength(128)
    path: string;

    @ApiProperty({ example: 102400 })
    @IsInt()
    size: number;
}
