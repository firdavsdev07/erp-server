import { ConflictException, Injectable } from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Group } from './entities/group.entity';
import { Repository } from 'typeorm';

@Injectable()
export class GroupsService {
  constructor(@InjectRepository(Group) private repo: Repository<Group>) {}

  //all group
  findAllGroup() {
    return this.repo.find();
  }
  // get one group
  findOneGroup(id: string) {
    return this.repo.findOneBy({ id: id });
  }
  //create group
  async groupCreate(data: CreateGroupDto) {
    const existingGroup = await this.repo.findOne({
      where: { title: data.title },
    });
    //check
    if (existingGroup) {
      throw new ConflictException('Login already exists');
    }

    const newGroup = this.repo.create({
      ...data,
      user: { id: data.teacherId } as any,
    });
    const group = await this.repo.save(newGroup);

    return group;
  }

  //delete group
  groupDelete(id: string) {
    return this.repo.delete(id);
  }
}
