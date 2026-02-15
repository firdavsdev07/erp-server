import { Controller, Get, Post, Body, Delete, Param, Patch } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { ApiAcceptedResponse, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { UpdateGroupDto } from './dto/update-group.dto';

@ApiTags('groups')
@ApiBearerAuth()
@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) { }

  @Get()
  findAll() {
    return this.groupsService.findAllGroup();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.groupsService.findOneGroup(id);
  }

  @Post()
  @ApiAcceptedResponse({ type: CreateGroupDto })
  groupCreate(@Body() body: CreateGroupDto) {
    return this.groupsService.groupCreate(body);
  }

  @Patch(':id')
  groupUpdate(@Param('id') id: string, @Body() body: UpdateGroupDto) {
    return this.groupsService.groupUpdate(id, body);
  }

  @Delete(':id')
  groupDelete(@Param('id') id: string) {
    return this.groupsService.groupDelete(id);
  }
}
