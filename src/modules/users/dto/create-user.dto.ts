import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsString,
  IsDateString,
  IsOptional,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Gender } from 'src/common/enums/gender.enum';
import { Roles } from 'src/common/enums/roles.enum';

export class CreateUserDto {
  @ApiProperty({ enum: Roles })
  @IsEnum(Roles)
  role: Roles;

  @ApiProperty()
  @IsString()
  @MaxLength(32)
  firstName: string;

  @ApiProperty()
  @IsString()
  @MaxLength(32)
  lastName: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  middleName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  profileImage?: string;

  @ApiProperty()
  @IsString()
  login: string;

  @ApiProperty()
  @IsString()
  @MinLength(5)
  password: string;

  @ApiProperty()
  @IsDateString()
  birthDate: Date;

  @ApiProperty({ enum: Gender })
  @IsEnum(Gender)
  gender: Gender;
}
