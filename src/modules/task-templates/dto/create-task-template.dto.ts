import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateTaskTemplateDto {
    @ApiProperty({ example: 'uuid-of-category' })
    @IsUUID()
    categoryId: string;

    @ApiProperty({ example: 'Binary Search' })
    @IsString()
    @MaxLength(128)
    title: string;

    @ApiPropertyOptional({ example: 'Implement a binary search algorithm' })
    @IsOptional()
    @IsString()
    @MaxLength(1024)
    description?: string;

    @ApiProperty({ example: 'Write a function that...' })
    @IsString()
    content: string;
}
