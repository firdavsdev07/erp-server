import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsString, IsDateString, IsOptional, MaxLength } from 'class-validator';

export class CreateLessonDto {
    @ApiProperty({ example: 'uuid-of-group' })
    @IsUUID()
    groupId: string;

    @ApiProperty({ example: 'Lesson 1: Introduction' })
    @IsString()
    @MaxLength(128)
    title: string;

    @ApiProperty({ example: '2026-03-01T09:00:00Z' })
    @IsDateString()
    startDate: Date;
}
