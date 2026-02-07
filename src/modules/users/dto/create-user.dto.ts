import { ApiProperty } from '@nestjs/swagger';
import { Gender } from 'src/common/enums/gender.enum';
import { Roles } from 'src/common/enums/roles.enum';

export class CreateUserDto {
  @ApiProperty()
  id: string;

  @ApiProperty({ enum: Roles })
  role: Roles;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty({ required: false })
  middleName?: string;

  @ApiProperty()
  login: string;

  @ApiProperty()
  password: string;

  @ApiProperty()
  birthDate: Date;

  @ApiProperty({ enum: Gender })
  gender: Gender;
}
