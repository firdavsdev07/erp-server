import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, IsEnum, Min, Max } from 'class-validator';
import { SubmissionStatus } from 'src/common/enums/submissionStatus.enum';

export class UpdateSubmissionDto {
    @ApiPropertyOptional({ example: 'Updated solution...' })
    @IsOptional()
    @IsString()
    content?: string;

    @ApiPropertyOptional({ example: 90 })
    @IsOptional()
    @IsInt()
    @Min(0)
    @Max(100)
    mark?: number;

    @ApiPropertyOptional({ example: 'Good work!' })
    @IsOptional()
    @IsString()
    feedback?: string;

    @ApiPropertyOptional({ enum: SubmissionStatus })
    @IsOptional()
    @IsEnum(SubmissionStatus)
    status?: SubmissionStatus;
}
