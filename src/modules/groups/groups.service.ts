import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Group } from './entities/group.entity';
import { Repository } from 'typeorm';

@Injectable()
export class GroupsService {
  constructor(@InjectRepository(Group) private repo: Repository<Group>) { }

  async findAllGroup() {
    return this.repo.find({ relations: { teacher: true } });
  }

  async findOneGroup(id: string) {
    const group = await this.repo.findOne({
      where: { id },
      relations: { teacher: true },
    });
    if (!group) throw new NotFoundException('Group not found');
    return group;
  }

  async groupCreate(data: CreateGroupDto) {
    const existingGroup = await this.repo.findOne({
      where: { title: data.title },
    });
    if (existingGroup) {
      throw new ConflictException('Group title already exists');
    }

    const newGroup = this.repo.create({
      ...data,
      teacher: { id: data.teacherId } as any,
    });
    return this.repo.save(newGroup);
  }

  async groupUpdate(id: string, data: UpdateGroupDto) {
    if (data.title) {
      const existing = await this.repo.findOne({
        where: { title: data.title },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException('Group title already exists');
      }
    }
    const group = await this.repo.preload({ id, ...data });
    if (!group) throw new NotFoundException('Group not found');
    return this.repo.save(group);
  }

  async groupDelete(id: string) {
    return this.repo.delete(id);
  }
}
