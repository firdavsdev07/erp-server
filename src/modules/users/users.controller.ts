import { Controller, Get, Post, Body, Delete, Param, Patch, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiCreatedResponse, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { UserResponseDto } from './dto/user-response.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Roles as RoleEnum } from 'src/common/enums/roles.enum';
import type { Request } from 'express';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
@Roles(RoleEnum.SUPERADMIN, RoleEnum.ADMIN)
export class UsersController {
  constructor(private readonly service: UsersService) { }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ type: UserResponseDto })
  create(@Body() body: CreateUserDto, @Req() req: Request) {
    const user = req.user as any;
    return this.service.userCreate(body, user?.role);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateUserDto, @Req() req: Request) {
    const user = req.user as any;
    return this.service.userUpdate(id, body, user?.role);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.userDelete(id);
  }
}
