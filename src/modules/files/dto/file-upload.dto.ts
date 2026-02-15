import { ApiProperty } from '@nestjs/swagger';

export class FileUploadDto {
    @ApiProperty({ type: 'string', format: 'binary' })
    file: any;

    @ApiProperty({ example: 'uuid-of-student' })
    studentId: string;

    @ApiProperty({ example: 'uuid-of-lesson' })
    lessonId: string;

    @ApiProperty({ example: 'uuid-of-submission' })
    submissionId: string;
}
