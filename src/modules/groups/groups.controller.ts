import { Controller, Get, Post, Body, Delete, Param } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { ApiAcceptedResponse } from '@nestjs/swagger';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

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

  @Delete(':id')
  groupDelete(@Param('id') id: string) {
    return this.groupsService.groupDelete(id);
  }
}
