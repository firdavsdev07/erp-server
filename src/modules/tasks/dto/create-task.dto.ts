import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsInt, IsOptional } from 'class-validator';

export class CreateTaskDto {
    @ApiProperty({ example: 'uuid-of-lesson' })
    @IsUUID()
    lessonId: string;

    @ApiProperty({ example: 'uuid-of-template' })
    @IsUUID()
    templateId: string;

    @ApiPropertyOptional({ example: 1 })
    @IsOptional()
    @IsInt()
    order?: number;
}
