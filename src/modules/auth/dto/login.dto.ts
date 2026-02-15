import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class LoginDto {
    @ApiProperty({ example: 'admin@erp.com' })
    @IsString()
    login: string;

    @ApiProperty({ example: '12345' })
    @IsString()
    @MinLength(5)
    password: string;
}
